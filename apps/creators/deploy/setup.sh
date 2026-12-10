#!/usr/bin/env bash
# CreatorTrack: one-step setup and deploy on Google Cloud.
#
# Run it in Google Cloud Shell (console.cloud.google.com, the >_ button):
#   git clone -b claude/wizardly-euler-8yzg7u https://github.com/yohanfonseka/OmniTrack.git
#   bash OmniTrack/apps/creators/deploy/setup.sh
#
# Safe to run again: it skips what already exists and redeploys the latest code.
# To get new code first:  cd OmniTrack && git pull && cd ..
#
# Options:
#   --update-keys   ask again for the keys you already saved (to change or add one)
#
# It only creates resources named "creatortrack" / "ct-*". It does not touch the
# OmniTrack agency app that lives in the same project.

set -euo pipefail

REGION="asia-southeast1"
SERVICE="creatortrack"
DATABASE="creatortrack"
DOMAIN="creatortrack.online"
RUN_SA_NAME="creatortrack-run"
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
UPDATE_KEYS=false
[[ "${1:-}" == "--update-keys" ]] && UPDATE_KEYS=true

bold() { printf '\n\033[1m%s\033[0m\n' "$*"; }
ok()   { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
fail() { printf '\n\033[31mStopped:\033[0m %s\n' "$*"; exit 1; }

# ---------------------------------------------------------------- 1. Project
bold "1/8  Checking your Google Cloud project"
command -v gcloud >/dev/null || fail "gcloud not found. Run this in Google Cloud Shell."
PROJECT="${PROJECT:-$(gcloud config get-value project 2>/dev/null || true)}"
[[ -n "$PROJECT" ]] || fail "No project selected. Run: gcloud config set project omnitrack-507708"
ACCOUNT="$(gcloud config get-value account 2>/dev/null || true)"
echo "  Project: $PROJECT"
echo "  Signed in as: ${ACCOUNT:-unknown}"
read -r -p "  Deploy CreatorTrack to this project? [y/N] " answer
[[ "$answer" =~ ^[Yy] ]] || fail "Cancelled. Choose the project with: gcloud config set project <id>"
PROJECT_NUMBER="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')"
RUN_SA="$RUN_SA_NAME@$PROJECT.iam.gserviceaccount.com"
RUN_URL="https://$SERVICE-$PROJECT_NUMBER.$REGION.run.app"
ok "Project found"

# ---------------------------------------------------------------- 2. APIs
bold "2/8  Turning on the Google Cloud services it needs (can take a minute)"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com \
  firestore.googleapis.com secretmanager.googleapis.com cloudscheduler.googleapis.com \
  --project "$PROJECT" --quiet
ok "Services on"

# ---------------------------------------------------------------- 3. Database
bold "3/8  Database"
if gcloud firestore databases describe --database="$DATABASE" --project "$PROJECT" >/dev/null 2>&1; then
  ok "Database '$DATABASE' already exists"
else
  gcloud firestore databases create --database="$DATABASE" --location="$REGION" \
    --type=firestore-native --project "$PROJECT" --quiet
  ok "Created database '$DATABASE' in $REGION"
fi

# ---------------------------------------------------------------- 4. Keys
bold "4/8  Keys and settings (stored in Secret Manager; what you type is hidden)"
[[ "$UPDATE_KEYS" == true ]] && echo "  (Press Enter on any question to keep what's already saved.)"

secret_exists() { gcloud secrets describe "$1" --project "$PROJECT" >/dev/null 2>&1; }
save_secret() {   # save_secret <name> <value>
  if secret_exists "$1"; then
    printf '%s' "$2" | gcloud secrets versions add "$1" --data-file=- --project "$PROJECT" --quiet >/dev/null
  else
    printf '%s' "$2" | gcloud secrets create "$1" --data-file=- --replication-policy=automatic \
      --project "$PROJECT" --quiet >/dev/null
  fi
}
# ask_secret <name> <question> <required|optional> [visible]
ask_secret() {
  local name="$1" question="$2" need="$3" visible="${4:-}" value=""
  if secret_exists "$name" && [[ "$UPDATE_KEYS" == false ]]; then
    ok "$question: using the saved value"; return
  fi
  while :; do
    if [[ -n "$visible" ]]; then read -r -p "  $question: " value
    else read -r -s -p "  $question: " value; echo; fi
    value="$(printf '%s' "$value" | tr -d '[:space:]' )"
    [[ "$visible" == "list" ]] && value="$(printf '%s' "$value" | tr 'A-Z' 'a-z')"
    if [[ -n "$value" ]]; then save_secret "$name" "$value"; ok "Saved"; return; fi
    if secret_exists "$name"; then ok "Kept the saved value"; return; fi
    if [[ "$need" == optional ]]; then warn "Skipped (that platform will show \"Coming soon\")"; return; fi
    echo "  This one is required."
  done
}

# Generated for you; never shown.
if secret_exists ct-token-key; then ok "Encryption key: already created"
else save_secret ct-token-key "$(openssl rand -base64 32)"; ok "Encryption key: created"; fi
if secret_exists ct-internal-secret; then ok "Scheduler secret: already created"
else save_secret ct-internal-secret "$(openssl rand -hex 24)"; ok "Scheduler secret: created"; fi

echo
echo "  Admin email(s): the address(es) that get the Admin page. Separate several with commas."
ask_secret ct-admin-emails "Admin email(s)" required list
echo
echo "  Resend sends sign-up, password and invite emails. Get a free key at resend.com > API Keys."
ask_secret ct-resend-key "Resend API key (starts with re_)" required
echo
echo "  Optional below: press Enter to skip any you don't have yet. Re-run with --update-keys to add them later."
ask_secret ct-google-client-id "Google OAuth Client ID" optional visible
ask_secret ct-google-secret "Google OAuth Client secret" optional
ask_secret ct-tiktok-client-key "TikTok Client key" optional visible
ask_secret ct-tiktok-secret "TikTok Client secret" optional
ask_secret ct-instagram-app-id "Instagram App ID" optional visible
ask_secret ct-instagram-secret "Instagram App secret" optional

# ---------------------------------------------------------------- 5. Permissions
bold "5/8  App permissions"
if ! gcloud iam service-accounts describe "$RUN_SA" --project "$PROJECT" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$RUN_SA_NAME" --display-name="CreatorTrack app" --project "$PROJECT" --quiet
  sleep 5   # give IAM a moment to see the new account
fi
gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$RUN_SA" \
  --role=roles/datastore.user --condition=None --quiet >/dev/null
SECRET_FLAGS=()
grant_and_map() {  # grant_and_map <ENV_VAR> <secret>
  secret_exists "$2" || return 1
  gcloud secrets add-iam-policy-binding "$2" --member="serviceAccount:$RUN_SA" \
    --role=roles/secretmanager.secretAccessor --project "$PROJECT" --quiet >/dev/null
  SECRET_FLAGS+=("$1=$2:latest")
}
grant_and_map TOKEN_ENCRYPTION_KEY ct-token-key
grant_and_map INTERNAL_SECRET ct-internal-secret
grant_and_map ADMIN_EMAILS ct-admin-emails
grant_and_map RESEND_API_KEY ct-resend-key
# A platform is switched on only when both of its values are saved.
pair() {  # pair <ID_VAR> <id-secret> <SECRET_VAR> <secret-secret> <label>
  if secret_exists "$2" && secret_exists "$4"; then
    grant_and_map "$1" "$2"; grant_and_map "$3" "$4"; ok "$5: on"
  else warn "$5: off (no keys yet)"; fi
}
pair GOOGLE_CLIENT_ID ct-google-client-id GOOGLE_CLIENT_SECRET ct-google-secret "Google sign-in + YouTube"
pair TIKTOK_CLIENT_KEY ct-tiktok-client-key TIKTOK_CLIENT_SECRET ct-tiktok-secret "TikTok"
pair INSTAGRAM_APP_ID ct-instagram-app-id INSTAGRAM_APP_SECRET ct-instagram-secret "Instagram"
ok "Permissions set"

# ---------------------------------------------------------------- 6. Deploy
domain_ready() {
  gcloud beta run domain-mappings describe --domain="$DOMAIN" --region="$REGION" --project "$PROJECT" \
    --format=json 2>/dev/null | python3 -c '
import json, sys
try: d = json.load(sys.stdin)
except Exception: sys.exit(1)
c = d.get("status", {}).get("conditions", [])
sys.exit(0 if any(x.get("type") == "Ready" and x.get("status") == "True" for x in c) else 1)'
}
if domain_ready; then BASE_URL="https://$DOMAIN"; else BASE_URL="$RUN_URL"; fi

bold "6/8  Building and deploying the app (about 5 minutes)"
echo "  Address the app will use: $BASE_URL"
SECRETS_JOINED="$(IFS=,; echo "${SECRET_FLAGS[*]}")"
gcloud run deploy "$SERVICE" --source "$APP_DIR" --region "$REGION" --project "$PROJECT" \
  --service-account "$RUN_SA" --allow-unauthenticated \
  --min-instances 0 --max-instances 3 --memory 512Mi --timeout 3600 \
  --set-env-vars "BASE_URL=$BASE_URL,FIRESTORE_DATABASE_ID=$DATABASE,FIREBASE_PROJECT_ID=$PROJECT" \
  --set-secrets "$SECRETS_JOINED" \
  --quiet
curl -fsS -o /dev/null "$RUN_URL/api/config" && ok "App is running at $RUN_URL" \
  || warn "Deployed, but the app didn't answer yet. Check: gcloud run services logs read $SERVICE --region $REGION"

# ---------------------------------------------------------------- 7. Jobs
bold "7/8  Scheduled jobs (daily stats refresh, Monday emails, nightly cleanup)"
INTERNAL="$(gcloud secrets versions access latest --secret=ct-internal-secret --project "$PROJECT")"
job() {  # job <name> <cron> <path>
  local args=(--location="$REGION" --schedule="$2" --time-zone=Asia/Colombo --uri="$BASE_URL$3"
    --http-method=POST --attempt-deadline=30m --project "$PROJECT" --quiet)
  if gcloud scheduler jobs describe "$1" --location="$REGION" --project "$PROJECT" >/dev/null 2>&1; then
    gcloud scheduler jobs update http "$1" "${args[@]}" --update-headers="x-internal-secret=$INTERNAL" >/dev/null
  else
    gcloud scheduler jobs create http "$1" "${args[@]}" --headers="x-internal-secret=$INTERNAL" >/dev/null
  fi
  ok "$1"
}
job ct-daily-sync    "17 2 * * *" /internal/sync
job ct-weekly-digest "23 9 * * 1" /internal/weekly-digest
job ct-cleanup       "41 3 * * *" /internal/cleanup

# ---------------------------------------------------------------- 8. Domain
bold "8/8  Your domain ($DOMAIN)"
print_records() {
  gcloud beta run domain-mappings describe --domain="$1" --region="$REGION" --project "$PROJECT" \
    --format=json 2>/dev/null | python3 -c '
import json, sys
d = json.load(sys.stdin)
recs = d.get("status", {}).get("resourceRecords", [])
for r in recs:
    host, kind, value = r.get("name") or "@", r["type"], r["rrdata"]
    print(f"    Type {kind:<6} Host {host:<6} Value {value}")
if not recs: print("    (records not ready yet; run the script again in a minute to see them)")'
}
if [[ "$BASE_URL" == "https://$DOMAIN" ]]; then
  ok "$DOMAIN is connected and has its security certificate"
elif ! gcloud domains list-user-verified --format='value(id)' 2>/dev/null | grep -qx "$DOMAIN"; then
  warn "Google doesn't know you own $DOMAIN yet. To prove it:"
  echo "    1. Run:  gcloud domains verify $DOMAIN"
  echo "       It shows a link to Google Search Console; open it and choose the TXT record method."
  echo "    2. In Namecheap > Domain List > Manage > Advanced DNS, add that TXT record (Host: @)."
  echo "    3. Click Verify in Search Console, then run this script again."
else
  for d in "$DOMAIN" "www.$DOMAIN"; do
    if ! gcloud beta run domain-mappings describe --domain="$d" --region="$REGION" --project "$PROJECT" >/dev/null 2>&1; then
      gcloud beta run domain-mappings create --service="$SERVICE" --domain="$d" --region="$REGION" \
        --project "$PROJECT" --quiet >/dev/null || warn "Couldn't connect $d (see the message above)."
    fi
  done
  sleep 10
  echo "  Add these records in Namecheap > Domain List > Manage > Advanced DNS."
  echo "  First delete any existing records for @ and www (like Namecheap's parking page)."
  echo "  For $DOMAIN:"; print_records "$DOMAIN"
  echo "  For www.$DOMAIN:"; print_records "www.$DOMAIN"
  echo
  echo "  DNS and the security certificate take from 15 minutes to a few hours."
  echo "  Then run this script once more: it switches the app over to https://$DOMAIN."
fi

# ---------------------------------------------------------------- Summary
bold "Done"
echo "  Open the app:  $BASE_URL"
echo
echo "  Redirect URIs to register in the Google and TikTok developer consoles"
echo "  (once $DOMAIN is connected; until then the platforms can't send people back):"
echo "    Google sign-in:  https://$DOMAIN/api/auth/google/callback"
echo "    YouTube:         https://$DOMAIN/api/connect/youtube/callback"
echo "    TikTok:          https://$DOMAIN/api/connect/tiktok/callback"
echo "    Instagram:       https://$DOMAIN/api/connect/instagram/callback"
echo
echo "  Sign up with your admin email to get the Admin page."
if [[ "$BASE_URL" != "https://$DOMAIN" ]]; then
  echo "  Emails only send once your domain is verified in Resend (resend.com > Domains)."
fi

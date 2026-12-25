# Umesh Phuyal Portfolio

The portfolio UI is built with React and Vite. Django provides the backend
contact API and sends submitted messages through SMTP.

## Run locally

1. Configure email in `backend/.env` by copying `backend/.env.example` and
   entering your SMTP account and app password. Keep `.env` private.
2. In a terminal, install and start Django:

   ```powershell
   cd backend
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   python -m pip install -r requirements.txt
   Copy-Item .env.example .env
   python manage.py migrate
   python manage.py runserver
   ```

3. In a second terminal, start the React frontend from the project root:

   ```powershell
   npm install
   npm run dev
   ```

   Open the Vite URL (usually `http://localhost:5173`). Vite proxies `/api`
   requests to Django at `http://127.0.0.1:8000`.

For Gmail SMTP, use a Google App Password rather than your regular account
password. Set `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL`,
and `CONTACT_EMAIL_TO` in `backend/.env`. The development-only Django secret
key must be replaced with a private `DJANGO_SECRET_KEY` before deployment.

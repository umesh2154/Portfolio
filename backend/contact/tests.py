import json

from django.core import mail
from django.test import Client, TestCase, override_settings
from django.urls import reverse


@override_settings(
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    DEFAULT_FROM_EMAIL="portfolio@example.com",
    CONTACT_EMAIL_TO="owner@example.com",
)
class ContactEmailTests(TestCase):
    def setUp(self):
        self.payload = {
            "name": "Test Sender",
            "email": "sender@example.com",
            "subject": "Portfolio enquiry",
            "message": "Hello from the test.",
        }

    def post_contact(self, payload):
        return self.client.post(
            reverse("send_contact_email"),
            data=json.dumps(payload),
            content_type="application/json",
        )

    def test_valid_contact_form_sends_email(self):
        response = self.post_contact(self.payload)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, ["owner@example.com"])
        self.assertEqual(mail.outbox[0].reply_to, ["sender@example.com"])

    def test_invalid_email_is_rejected_without_sending(self):
        payload = {**self.payload, "email": "not-an-email"}

        response = self.post_contact(payload)

        self.assertEqual(response.status_code, 400)
        self.assertIn("errors", response.json())
        self.assertEqual(len(mail.outbox), 0)

    def test_contact_endpoint_requires_csrf_token(self):
        csrf_client = Client(enforce_csrf_checks=True)

        response = csrf_client.post(
            reverse("send_contact_email"),
            data=json.dumps(self.payload),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 403)

    def test_csrf_endpoint_sets_cookie(self):
        response = self.client.get(reverse("csrf_cookie"))

        self.assertEqual(response.status_code, 200)
        self.assertIn("csrftoken", response.cookies)

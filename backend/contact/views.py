import json
import logging
import smtplib
from django.middleware.csrf import get_token

from django.conf import settings
from django.core.mail import EmailMessage
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_protect
from django.views.decorators.http import require_GET, require_POST

from .forms import ContactForm

logger = logging.getLogger(__name__)


@require_GET
@ensure_csrf_cookie
def csrf_cookie(request):
    return JsonResponse(
        {
            "detail": "CSRF cookie set.",
            "csrfToken": get_token(request),
        }
    )


@require_POST
@csrf_protect
def send_contact_email(request):
    if request.content_type != "application/json":
        return JsonResponse({"error": "Send the form as JSON."}, status=415)

    try:
        payload = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"error": "The request body must be valid JSON."}, status=400
        )

    if not isinstance(payload, dict):
        return JsonResponse(
            {"error": "The request body must be a JSON object."}, status=400
        )

    form = ContactForm(payload)
    if not form.is_valid():
        return JsonResponse({"errors": form.errors.get_json_data()}, status=400)

    if not settings.CONTACT_EMAIL_TO or not settings.DEFAULT_FROM_EMAIL:
        logger.error("Contact email settings are incomplete.")
        return JsonResponse(
            {"error": "Email delivery is not configured on the server yet."},
            status=503,
        )

    cleaned = form.cleaned_data
    message = f"From: {cleaned['name']} <{cleaned['email']}>\n\n{cleaned['message']}"
    try:
        sent_count = send_mail(
            subject=cleaned["subject"],
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.CONTACT_EMAIL_TO],
            reply_to=[cleaned["email"]],
            fail_silently=False,
        )
    except (OSError, smtplib.SMTPException):
        logger.exception("Could not send portfolio contact email.")
        return JsonResponse(
            {"error": "Email delivery failed. Please try again later."},
            status=502,
        )

    if sent_count != 1:
        logger.error("Email backend did not send the portfolio contact message.")
        return JsonResponse(
            {"error": "Email delivery failed. Please try again later."},
            status=502,
        )

    logger.info("Portfolio contact email sent.")
    return JsonResponse({"message": "Thanks! Your message has been sent."})

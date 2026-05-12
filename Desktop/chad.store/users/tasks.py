from celery import shared_task
from django.core.mail import send_mail

@shared_task
def send_mail_async(subject,message,recipient_mail):
    send_mail(subject,message,"no-reply@example.com",[recipient_mail])

from django.urls import path
from.views import*

urlpatterns = [
   
    path('submit_contact/',submit_contact,name="submit_contact"),

]
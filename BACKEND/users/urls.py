
from django.urls import path
from .views import *

urlpatterns = [
    path('donor/', DonorView.as_view()),
    path('donor/<int:pk>/', DonorView.as_view()),
    path('hospital/', HospitalView.as_view()),
    path('hospital/<int:pk>/', HospitalView.as_view()),
    path('doctor/', DoctorView.as_view()),
    path('doctor/<int:pk>/', DoctorView.as_view()),
    path('login/', LoginView.as_view()),
    path('login/<int:pk>/', LoginView.as_view()),
    path('/forgot-password', ForgotPasswordView.as_view()),
    path('forgot-password/<int:pk>/', ForgotPasswordView.as_view()),
    path('search-list/', SearchView.as_view()),
    path('<str:user_type>/<int:pk>/', UserProfileView.as_view(), name='user-profile')
 
 
 
   
]

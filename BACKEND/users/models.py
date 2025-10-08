from django.db import models

# Donor
class Donor(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=528)
    password = models.CharField(max_length=128)
    age = models.IntegerField()
    gender = models.CharField(max_length=10)
    phone = models.CharField(max_length=15)
    location = models.CharField(max_length=100)
    blood_group = models.CharField(max_length=5)
    photo = models.ImageField(upload_to="donors/", null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.blood_group})"


# Doctor
class Doctor(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    age = models.IntegerField(null=True, blank=True)
    gender = models.CharField(max_length=10, default="Unknown")
    specialization = models.CharField(max_length=100)
    license = models.CharField(max_length=50, default="Not Provided")
    hospitalname = models.CharField(max_length=200, default="Unknown Hospital")
    location = models.CharField(max_length=100, default="Unknown")
    phone = models.CharField(max_length=15)
    photo = models.ImageField(upload_to="doctor/", null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.specialization})"


# Hospital
class Hospital(models.Model):
    hospitalname = models.CharField(max_length=200)
    blood_units = models.JSONField(default=dict)  # stores {"A+": 5, "O-": 2, ...}
    address = models.TextField()
    location = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)

    def __str__(self):
        return self.hospitalname




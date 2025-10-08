from rest_framework import serializers
from .models import *
from django.contrib.auth.hashers import make_password

class DonorSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = Donor
        fields = '__all__'

    def create(self, validated_data):

        password = validated_data.pop('password', None) 
   
        instance = self.Meta.model(**validated_data)

        if password is not None:
            instance.password = make_password(password) 
            

        instance.save()
        return instance

class HospitalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hospital
        fields ='__all__'

class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields ='__all__'





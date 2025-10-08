from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import *
from .serializers import *
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated



class DonorView(APIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser] 

    def get(self, request, pk=None):
        if pk:  # GET one donor
            try:
                donor = Donor.objects.get(pk=pk)
                serializer = DonorSerializer(donor)
                return Response(serializer.data)
            except Donor.DoesNotExist:
                return Response({"error": "Donor not found"}, status=status.HTTP_404_NOT_FOUND)
        else:  # GET all donors
            donors = Donor.objects.all()
            serializer = DonorSerializer(donors, many=True)
            return Response(serializer.data)

    def post(self, request):
        email = request.data.get('email')

        # Check if email already exists
        if Donor.objects.filter(email=email).exists():
            return Response(
                {"error": "This email is already registered."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = DonorSerializer(data=request.data  )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "New donor stored successfully"},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        try:
            donor = Donor.objects.get(pk=pk)
        except Donor.DoesNotExist:
            return Response({"error": "Donor not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = DonorSerializer(donor, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Donor updated successfully"})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        try:
            donor = Donor.objects.get(pk=pk)
        except Donor.DoesNotExist:
            return Response({"error": "Donor not found"}, status=status.HTTP_404_NOT_FOUND)

        donor.delete()
        return Response({"message": "Donor deleted successfully"}, status=status.HTTP_204_NO_CONTENT)


class HospitalView(APIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]


    def get(self, request, pk=None):
        if pk:  # GET one donor
            try:
                hospital = Hospital.objects.get(pk=pk)
                serializer = HospitalSerializer(hospital)
                return Response(serializer.data)
            except Hospital.DoesNotExist:
                return Response({"error": "hospital not found"}, status=status.HTTP_404_NOT_FOUND)
        else:  # GET all donors
            hospitals = Hospital.objects.all()
            serializer = HospitalSerializer(hospitals, many=True)
            return Response(serializer.data)

    def post(self, request):
        email = request.data.get('email')

        # Check if email already exists
        if Hospital.objects.filter(email=email).exists():
            return Response(
                {"error": "This email is already registered."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = HospitalSerializer(data=request.data  )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "New Hospital stored successfully"},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        try:
            hospital = Hospital.objects.get(pk=pk)
        except Hospital.DoesNotExist:
            return Response({"error": "hospital not found"}, status=status.HTTP_404_NOT_FOUND)

        serializer = HospitalSerializer(hospital, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "hospital updated successfully"})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        try:
            hospital = Hospital.objects.get(pk=pk)
        except Hospital.DoesNotExist:
            return Response({"error": "Hospital not found"}, status=status.HTTP_404_NOT_FOUND)

        hospital.delete()
        return Response({"message": "hospital deleted successfully"}, status=status.HTTP_204_NO_CONTENT)


class DoctorView(APIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    
    def get (self,request,pk=None):
        if pk:
            try:
                doctor = Doctor.objects.get(pk=pk)
                doctor_list = DoctorSerializer(doctor)
                return Response(doctor_list.data)
            except Doctor.DoesNotExist:
                return Response ({"error":"hospital not found"}, status=status.HTTP_404_NOT_FOUND)
        else:
            doctor=Doctor.objects.all()
            doctor_list=DoctorSerializer(doctor,many=True)
            return Response(doctor_list.data)
        
    def post (self,request):
        email =request.data.get('email')

        if Doctor.objects.filter(email=email).exists():
            return Response(
                {"error": "this email is already registered."},
                status=status.HTTP_400_BAD_REQUEST
            )
        doctor_list = DoctorSerializer(data=request.data)
        if doctor_list.is_valid():
            doctor_list.save()
            return Response(
                {"message": "New Hospital stored successfully"},
                status=status.HTTP_201_CREATED
            )
        return Response(doctor_list.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self,request,pk):

        try:
            doctor=Doctor.objects.get(pk=pk)
        except Doctor.DoesNotExist:
            return Response({"error":"doctor not found"},status=status.HTTP_404_NOT_FOUND)
        
        doctor_list=DoctorSerializer(doctor,data=request.data,partial=True)
        if doctor_list.is_valid():
            doctor_list.save()
            return Response({"message":"doctor updated successfully"})
        return Response(doctor_list.errors, status=status.HTTP_400_BAD_REQUEST)
     
    def delete(self,request,pk):
        try:
            doctor=Doctor.objects.get(pk=pk)
        except Doctor.DoesNotExist:
             return Response({"error": "doctor not found"}, status=status.HTTP_404_NOT_FOUND)

        doctor.delete()
        return Response({"message": "doctor deleted successfully"}, status=status.HTTP_204_NO_CONTENT)


class LoginView(APIView):
    def post(self, request):
        user_type = request.data.get("user_type")
        email = request.data.get("email")
        password = request.data.get("password")

        if not user_type or not email or not password:
            return Response({"error": "All fields are required."}, status=status.HTTP_400_BAD_REQUEST)

        user = None
        user_id = None

        if user_type == "Doctor":
            try:
                user = Doctor.objects.get(email=email)
                user_id = user.id
            except Doctor.DoesNotExist:
                return Response({"error": "Email not registered for Doctor"}, status=status.HTTP_404_NOT_FOUND)

        elif user_type == "Donor":
            try:
                user = Donor.objects.get(email=email)
                user_id = user.id
            except Donor.DoesNotExist:
                return Response({"error": "Email not registered for Donor"}, status=status.HTTP_404_NOT_FOUND)

        elif user_type == "Hospital":
            try:
                user = Hospital.objects.get(email=email)
                user_id = user.id
            except Hospital.DoesNotExist:
                return Response({"error": "Email not registered for Hospital"}, status=status.HTTP_404_NOT_FOUND)
        else:
            return Response({"error": "Invalid user type"}, status=status.HTTP_400_BAD_REQUEST)

        if user.password != password:
            return Response({"error": "Incorrect password"}, status=status.HTTP_401_UNAUTHORIZED)

        # Send user_id in response
        return Response({
            "message": f"{user_type} login successful!",
            "token": "dummy-token",
            "user_id": user_id  # <-- important!
        }, status=status.HTTP_200_OK)

class ForgotPasswordView(APIView):
    def post(self, request):
        user_type = request.data.get("user_type")
        email = request.data.get("email")

        if not user_type or not email:
            return Response({"error": "User type and email required"}, status=status.HTTP_400_BAD_REQUEST)

        user = None
        if user_type == "Doctor":
            user = Doctor.objects.filter(email=email).first()
        elif user_type == "Donor":
            user = Donor.objects.filter(email=email).first()
        elif user_type == "Hospital":
            user = Hospital.objects.filter(email=email).first()

        if not user:
            return Response({"error": "Email not found"}, status=status.HTTP_404_NOT_FOUND)

      
        return Response({"message": "Password reset allowed", "email": email}, status=status.HTTP_200_OK)
    

class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, user_type, pk):
        """
        user_type: donor / doctor / hospital
        pk: user id
        """
        if user_type == "donor":
            obj =  Donor.objects.get( pk=pk)
            serializer = DonorSerializer(obj)
        elif user_type == "doctor":
            obj = Doctor.objects.get( pk=pk)
            serializer = DoctorSerializer(obj)
        elif user_type == "hospital":
            obj =  Hospital.objects.get( pk=pk)
            serializer = HospitalSerializer(obj)
        else:
            return Response({"error": "Invalid user type"}, status=400)

        return Response(serializer.data)
      
class SearchView(APIView):
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get(self, request, format=None):   
        location = request.GET.get("location")
        blood_group = request.GET.get("blood_group")

        donors = Donor.objects.all()
        if location:
            donors = donors.filter(location__icontains=location)
        if blood_group:
            donors = donors.filter(blood_group__iexact=blood_group)

        hospitals = Hospital.objects.all()
        if location:
            hospitals = hospitals.filter(location__icontains=location)

        donor_serializer = DonorSerializer(donors, many=True)
        hospital_serializer = HospitalSerializer(hospitals, many=True)

        return Response({
            "donors": donor_serializer.data,
            "hospitals": hospital_serializer.data
        })
    


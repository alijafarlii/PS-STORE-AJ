from django.conf import settings
from django.contrib.auth.models import User

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import RegisterSerializer, UserSerializer


def allowed_origin(request):
    return request.headers.get('Origin') in settings.AUTH_ALLOWED_ORIGINS


class RegisterView(generics.CreateAPIView):

    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class ProfileView(generics.RetrieveAPIView):

    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class LoginView(TokenObtainPairView):

    def post(self, request, *args, **kwargs):

        if not allowed_origin(request):
            return Response(status=403)

        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:

            refresh = response.data.pop('refresh')

            response.set_cookie(
                key='refresh_token',
                value=refresh,
                httponly=True,
                secure=settings.AUTH_COOKIE_SECURE,
                samesite='Lax',
                max_age=7 * 24 * 60 * 60,
                path='/api/auth/'
            )

        return response


class RefreshView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        if not allowed_origin(request):
            return Response(status=403)

        refresh_token = request.COOKIES.get('refresh_token')

        if not refresh_token:
            return Response(
                {'detail': 'No refresh token'},
                status=401
            )

        try:
            refresh = RefreshToken(refresh_token)

            return Response({
                'access': str(refresh.access_token)
            })

        except TokenError:

            return Response(
                {'detail': 'Invalid or expired token'},
                status=401
            )


class LogoutView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        if not allowed_origin(request):
            return Response(status=403)

        refresh_token = request.COOKIES.get('refresh_token')

        if refresh_token:
            try:
                RefreshToken(refresh_token).blacklist()
            except TokenError:
                pass

        response = Response({
            'message': 'Logged out successfully'
        })

        response.delete_cookie(
            'refresh_token',
            path='/api/auth/',
            samesite='Lax'
        )

        return response
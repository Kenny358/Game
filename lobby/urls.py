from django.urls import path
from . import views
from cabin import views as cabin_views

urlpatterns = [
    path("", views.home, name="home"),
    path("login/", views.login_view, name="login"),
    path("logout/", views.logout_view, name="logout"),
    path("password/", views.password_view, name="password"),
    path("rooms/create/", views.create_room, name="create"),
    path("join/", views.join_room, name="join"),
    path("join/<str:code>/", views.join_room, name="invite"),
    path("rooms/<uuid:room_id>/", views.room_view, name="room"),
    path("rooms/<uuid:room_id>/state/", views.room_state, name="state"),
    path("rooms/<uuid:room_id>/cabin/", cabin_views.cabin_view, name="cabin"),
    path("rooms/<uuid:room_id>/cabin/ticket/", cabin_views.ticket_view, name="cabin-ticket"),
    path("rooms/<uuid:room_id>/<str:action>/", views.room_action, name="action"),
]

from django.shortcuts import render
from rest_framework import generics

from blog_app.models import Post
from blog_app.serializers import PostSerializer


# Create your views here.


class PostList(generics.ListCreateAPIView):
    queryset = Post.objects.all().order_by('-date')
    serializer_class = PostSerializer

class PostDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
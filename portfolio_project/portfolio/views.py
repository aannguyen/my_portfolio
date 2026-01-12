from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib import messages
from .models import Project, BlogPost, Contact, Skill
from .forms import ContactForm


def index(request):
    """Trang chủ - hiển thị featured projects, skills, và blog posts mới nhất"""
    featured_projects = Project.objects.filter(is_featured=True)[:6]
    latest_posts = BlogPost.objects.filter(status='published')[:3]
    skills = Skill.objects.all()
    
    context = {
        'featured_projects': featured_projects,
        'latest_posts': latest_posts,
        'skills': skills,
    }
    return render(request, 'portfolio/index.html', context)


def project_list(request):
    """Danh sách tất cả các dự án với filter theo category"""
    projects = Project.objects.all()
    category = request.GET.get('category', '')
    
    if category:
        projects = projects.filter(category=category)
    
    categories = Project.objects.values_list('category', flat=True).distinct()
    
    context = {
        'projects': projects,
        'categories': categories,
        'selected_category': category,
    }
    return render(request, 'portfolio/project_list.html', context)


def project_detail(request, slug):
    """Chi tiết một dự án"""
    project = get_object_or_404(Project, slug=slug)
    related_projects = Project.objects.exclude(id=project.id).filter(category=project.category)[:3]
    
    context = {
        'project': project,
        'related_projects': related_projects,
    }
    return render(request, 'portfolio/project_detail.html', context)


def blog_list(request):
    """Danh sách tất cả các bài blog đã publish"""
    posts = BlogPost.objects.filter(status='published')
    category = request.GET.get('category', '')
    search = request.GET.get('search', '')
    
    if category:
        posts = posts.filter(category=category)
    
    if search:
        posts = posts.filter(title__icontains=search) | posts.filter(content__icontains=search)
    
    categories = BlogPost.objects.filter(status='published').values_list('category', flat=True).distinct()
    
    context = {
        'posts': posts,
        'categories': categories,
        'selected_category': category,
        'search_query': search,
    }
    return render(request, 'portfolio/blog_list.html', context)


def blog_detail(request, slug):
    """Chi tiết một bài blog"""
    post = get_object_or_404(BlogPost, slug=slug, status='published')
    
    # Tăng view count
    post.views += 1
    post.save(update_fields=['views'])
    
    # Lấy bài viết liên quan
    related_posts = BlogPost.objects.filter(
        status='published',
        category=post.category
    ).exclude(id=post.id)[:3]
    
    context = {
        'post': post,
        'related_posts': related_posts,
    }
    return render(request, 'portfolio/blog_detail.html', context)


def contact(request):
    """Trang liên hệ - hiển thị form"""
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('portfolio:contact_success')
    else:
        form = ContactForm()
    
    context = {
        'form': form,
    }
    return render(request, 'portfolio/contact.html', context)


def contact_success(request):
    """Trang thành công sau khi gửi form"""
    return render(request, 'portfolio/contact_success.html')

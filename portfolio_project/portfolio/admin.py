from django.contrib import admin
from .models import Project, BlogPost, Contact, Skill
# Register your models here.

admin.site.register(Project)
admin.site.register(BlogPost)
admin.site.register(Contact)
admin.site.register(Skill)

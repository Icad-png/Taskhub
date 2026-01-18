from django.contrib import admin
from .models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    # Menentukan kolom apa saja yang muncul di daftar tabel admin
    list_display = ('title', 'user', 'priority', 'deadline', 'status', 'created_at')
    
    # Menambahkan filter di samping kanan
    list_filter = ('status', 'priority', 'deadline', 'user')
    
    # Menambahkan kolom pencarian berdasarkan judul dan username
    search_fields = ('title', 'description', 'user__username')
    
    # Menambahkan fitur pengurutan default
    ordering = ('-created_at',)
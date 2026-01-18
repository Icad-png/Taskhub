from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Task

# ==========================================
# 1. SISTEM AUTENTIKASI (LOGIN & REGISTER)
# ==========================================

def register_view(request):
    if request.method == 'POST':
        # Mengambil data dari name="" di register.html
        u = request.POST.get('username')
        p1 = request.POST.get('password1')
        p2 = request.POST.get('password2')

        if p1 != p2:
            messages.error(request, "Password tidak cocok!")
            return render(request, 'register.html')

        if User.objects.filter(username=u).exists():
            messages.error(request, "Username sudah terdaftar!")
            return render(request, 'register.html')

        # Buat user baru dan langsung login
        user = User.objects.create_user(username=u, password=p1)
        login(request, user)
        return redirect('index')
        
    return render(request, 'register.html')

def login_view(request):
    if request.method == 'POST':
        # Mengambil data dari name="" di login.html
        u = request.POST.get('username')
        p = request.POST.get('password')
        
        user = authenticate(request, username=u, password=p)
        
        if user is not None:
            login(request, user)
            return redirect('index')
        else:
            messages.error(request, "Username atau Password salah!")
            
    return render(request, 'login.html')

def logout_view(request):
    logout(request)
    return redirect('login')


# ==========================================
# 2. MANAJEMEN TUGAS (CRUD)
# ==========================================

@login_required
def dashboard(request):
    status_filter = request.GET.get('status', 'semua') # Ambil filter dari URL
    tasks = Task.objects.filter(user=request.user)

    if status_filter == 'belum-selesai':
        tasks = tasks.filter(status='Belum Selesai')
    elif status_filter == 'selesai':
        tasks = tasks.filter(status='Selesai')

    return render(request, 'index.html', {'tasks': tasks.order_by('deadline'), 'current_filter': status_filter})
@login_required
def add_task(request):
    if request.method == 'POST':
        # Mengambil data dari name="" di task-add.html
        Task.objects.create(
            user=request.user,
            title=request.POST.get('title'),
            description=request.POST.get('desc'),
            deadline=request.POST.get('deadline'),
            alarm_time=request.POST.get('alarm_time'),
            priority=request.POST.get('priority'),
            status="Belum Selesai"
        )
        return redirect('index')
    return render(request, 'task-add.html')

@login_required
def task_edit(request, pk):
    # Memastikan tugas yang diedit adalah milik user tersebut
    task = get_object_or_404(Task, pk=pk, user=request.user)
    
    if request.method == 'POST':
        # Update data dari form task-edit.html
        task.title = request.POST.get('title')
        task.description = request.POST.get('desc')
        task.deadline = request.POST.get('deadline')
        task.alarm_time = request.POST.get('alarm_time')
        task.priority = request.POST.get('priority')
        task.status = request.POST.get('status')
        task.save()
        return redirect('index')
        
    return render(request, 'task-edit.html', {'task': task})

@login_required
def delete_task(request, pk):
    task = get_object_or_404(Task, pk=pk, user=request.user)
    task.delete()
    return redirect('index')

@login_required
def settings_view(request):
    # Mengambil data user yang sedang login untuk ditampilkan di settings.html
    return render(request, 'settings.html')
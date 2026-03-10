import { Component, HostListener, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: 'angular' | 'fullstack' | 'uiux';
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Soumyaranjan Narendra - Senior Angular Developer';
  mobileNavActive = false;
  activeSection = 'hero';
  activeFilter: 'all' | 'angular' | 'fullstack' | 'uiux' = 'all';

  projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform built with Angular and NgRx',
      image: 'assets/img/portfolio/portfolio-1.jpg',
      technologies: ['Angular', 'NgRx', 'Bootstrap'],
      category: 'angular'
    },
    {
      title: 'Healthcare Dashboard',
      description: 'Real-time healthcare analytics dashboard for hospitals',
      image: 'assets/img/portfolio/portfolio-2.jpg',
      technologies: ['Angular', 'RxJS', 'D3.js'],
      category: 'fullstack'
    },
    {
      title: 'Banking Portal',
      description: 'Secure banking portal with real-time transaction updates',
      image: 'assets/img/portfolio/portfolio-3.jpg',
      technologies: ['Angular', 'Node.js', 'MongoDB'],
      category: 'fullstack'
    },
    {
      title: 'UI Design System',
      description: 'Comprehensive design system with reusable components',
      image: 'assets/img/portfolio/portfolio-4.jpg',
      technologies: ['Figma', 'Angular', 'SCSS'],
      category: 'uiux'
    },
    {
      title: 'Real Estate Platform',
      description: 'Property listing platform with advanced search filters',
      image: 'assets/img/portfolio/portfolio-5.jpg',
      technologies: ['Angular', 'Express', 'PostgreSQL'],
      category: 'fullstack'
    },
    {
      title: 'Project Management Tool',
      description: 'Kanban-style project management application',
      image: 'assets/img/portfolio/portfolio-6.jpg',
      technologies: ['Angular', 'NgRx', 'Firebase'],
      category: 'angular'
    }
  ];

  filteredProjects: Project[] = [];

  constructor() {
    this.filteredProjects = this.projects;
  }

  ngOnInit(): void {
    this.initSmoothScroll();
    this.observeSections();
  }

  toggleMobileNav(): void {
    this.mobileNavActive = !this.mobileNavActive;
    document.body.classList.toggle('mobile-nav-active', this.mobileNavActive);
  }

  closeMobileNav(): void {
    if (this.mobileNavActive) {
      this.mobileNavActive = false;
      document.body.classList.remove('mobile-nav-active');
    }
  }

  filterProjects(category: 'all' | 'angular' | 'fullstack' | 'uiux'): void {
    this.activeFilter = category;
    this.filteredProjects = category === 'all' 
      ? this.projects 
      : this.projects.filter(p => p.category === category);
  }

  onSubmit(form: NgForm): void {
    if (form.valid) {
      console.log('Form submitted:', form.value);
      // Implement your form submission logic here
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    if (event.target.innerWidth > 1024 && this.mobileNavActive) {
      this.closeMobileNav();
    }
  }

  private initSmoothScroll(): void {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e: any) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        if (targetId && targetId !== '#') {
          const target = document.querySelector(targetId);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }

  private observeSections(): void {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.activeSection = entry.target.id;
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(section => observer.observe(section));
  }
}
import { Component, signal } from '@angular/core';
import { JsonTableComponent } from '@my-org/lib';
import { Video } from '@my-org/vid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [JsonTableComponent, Video],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly videoUrl =
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
  protected readonly mockUsers = signal([
    {
      id: 1,
      name: 'Olivia Vance',
      email: 'olivia.vance@example.com',
      role: 'Administrator',
      isActive: true,
      registrationDate: '2024-03-12',
      details: { department: 'Engineering', office: 'New York', floor: 4 },
      skills: ['Angular', 'TypeScript', 'SCSS', 'Nx Workspace'],
    },
    {
      id: 2,
      name: 'Marcus Aurelius',
      email: 'marcus.a@example.com',
      role: 'Moderator',
      isActive: true,
      registrationDate: '2024-05-18',
      details: { department: 'Operations', office: 'Rome', floor: 1 },
      skills: ['Philosophy', 'Leadership', 'Public Speaking'],
    },
    {
      id: 3,
      name: 'Ada Lovelace',
      email: 'ada.l@example.com',
      role: 'Developer',
      isActive: false,
      registrationDate: '2023-11-01',
      details: { department: 'Research & Dev', office: 'London', floor: 2 },
      skills: ['Analytics', 'Mathematics', 'Machine Code'],
    },
    {
      id: 4,
      name: 'Linus Torvalds',
      email: 'linus.t@example.com',
      role: 'Architect',
      isActive: true,
      registrationDate: '2024-01-15',
      details: { department: 'Kernel Dev', office: 'Helsinki', floor: 7 },
      skills: ['C', 'Git', 'Linux', 'System Design'],
    },
    {
      id: 5,
      name: 'Alan Turing',
      email: 'alan.t@example.com',
      role: 'Researcher',
      isActive: false,
      registrationDate: null,
      details: null,
      skills: [],
    },
    {
      id: 6,
      name: 'Grace Hopper',
      email: 'grace.h@example.com',
      role: 'Architect',
      isActive: true,
      registrationDate: '2024-02-28',
      details: { department: 'Compiler Team', office: 'Washington DC', floor: 12 },
      skills: ['COBOL', 'Compilers', 'Debugging'],
    },
  ]);
}

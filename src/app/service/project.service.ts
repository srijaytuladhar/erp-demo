import { Injectable } from '@angular/core';
import { ProjectDto } from '../model/project-dto';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private readonly KEY = 'projects';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllActiveProject(): Observable<ProjectDto[]> {
    const projects = this.localStorageService.getAll<ProjectDto>(this.KEY);
    return of(projects).pipe(delay(400));
  }

  createProject(projectDto: ProjectDto): Observable<any> {
    const newProject = this.localStorageService.create<ProjectDto>(this.KEY, projectDto);
    return of({ message: 'Project created successfully', data: newProject }).pipe(delay(500));
  }

  deleteProject(id: number): Observable<any> {
    this.localStorageService.delete(this.KEY, id);
    return of({ message: 'Project deleted successfully' }).pipe(delay(500));
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { ProjectDto } from '../model/project-dto';


@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(private _http: HttpClient) { }

  fetchAllActiveProject() {
    return this._http.get<ProjectDto[]>(PathConstant.API_ENDPOINT + 'project');
  }

 
  createProject(projectDto: ProjectDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'project/create', projectDto, {headers: headers});
  }

  deleteProject(id: number) {
    return this._http.delete(PathConstant.API_ENDPOINT + 'project/delete/' + id);
  }
}

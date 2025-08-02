import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PathConstant } from '../config/path-constant';
import { Observable } from 'rxjs';
import { DocusignDto } from '../model/docusign-dto';

@Injectable({
  providedIn: 'root'
})
export class DocusignService {

  constructor(private _http: HttpClient) { }

  fetchAllDocusign() {
    return this._http.get<DocusignDto[]>(PathConstant.API_ENDPOINT + 'docusign');
  }

  sendDocument(formData): Observable<any> {
    return this._http.post(PathConstant.API_ENDPOINT +'docusign/upload', formData);
  }

  getDocusignById(id: number): Observable<DocusignDto> {
    return this._http.get<DocusignDto>(`${PathConstant.API_ENDPOINT}docusign/${id}`);
  }

  submitDocument(formData): Observable<any> {
    return this._http.post(PathConstant.API_ENDPOINT +'docusign/submit', formData);
  }

  deleteDocusign(id: number) {
    return this._http.delete(PathConstant.API_ENDPOINT + 'docusign/delete-docusign/' + id);
  }
}

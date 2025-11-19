import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignUp } from '../Interface/signup';
import { Observable } from 'rxjs';
import { LoginResponse } from '../Interface/login';
import { Properties } from '../Interface/property';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl : string = "https://localhost:7242/api/user";
  private propUrl : string = "https://localhost:7242/api/Properties";
  private token = "jwtToken";


  constructor(private http : HttpClient) { }

  registerUser (user : SignUp) : Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/register`, user);
  }

  loginUser(email : string, password : string) : Observable<LoginResponse>{
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {email, password})
  }

  setToken(token : string){
    localStorage.setItem(this.token, token);
  }

  getToken () : string | null{
    return localStorage.getItem(this.token);
  }

  logout(){
    localStorage.removeItem(this.token);
  }

  isTokenExpired() : boolean{
    const tokenKey = this.getToken();

    if (!tokenKey) return true;

    try
    {
      const payload = tokenKey.split('.')[1];

      const decodePayload = JSON.parse(atob(payload));

      const exp = decodePayload.exp;

      const now = Math.floor(Date.now() / 1000);

      return exp < now;
    }
    catch(error)
    {
      console.error("Error decoding token : ", error);
      return true;
    }
  }


  getProperties() : Observable<Properties[]>{
    return this.http.get<Properties[]>(this.propUrl);
  }

  getPropertyById(id: number): Observable<any> {
  return this.http.get(`${this.propUrl}/PropertyDetails?id=${id}`);
}

getPropertyByCategoryId(id : number): Observable<any>{
return this.http.get(`${this.propUrl}/PropertyList?categoryId=${id}`)
}

searchProperties(address : string): Observable<any>{
return this.http.get(`${this.propUrl}/SearchProperties?address=${address}`);
}

}

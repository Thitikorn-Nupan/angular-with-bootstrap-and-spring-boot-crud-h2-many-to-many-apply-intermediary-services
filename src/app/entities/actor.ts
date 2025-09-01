import {Movie} from "./movie";

export class Actor {
  public aid? : string
  public fullName? : string
  public born? : string
  public contact? : string
  public movies? : Movie[]

  constructor(aid?: string, fullName?: string, born?: string, contact?: string, movies?: Movie[]) {
    this.aid = aid;
    this.fullName = fullName;
    this.born = born;
    this.contact = contact;
    this.movies = movies;
  }
}

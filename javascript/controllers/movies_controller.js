import { Controller } from "@hotwired/stimulus";
import { API_KEY } from '../../apiKey.js'

// conecta no elemento com data-controller="movies"
export default class extends Controller {
  static targets = ['input', 'list'];

  fetchMovies(query) {
    const url = `http://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
    fetch(url)
    .then((response) => response.json())
    .then((data) => {
        this.listTarget.innerHTML = '';
        this.insertMovies(data)
      });
  }

  insertMovies(data) {
    data.Search.forEach(movie => this.insertOneMovie(movie));
  }

  insertOneMovie(movie) {
    const tag = `<li class="col-2">
      <img src="${movie.Poster}" alt="${movie.Title}" class="img-fluid">
    </li>`;
    this.listTarget.insertAdjacentHTML("beforeend", tag);
  }

  search(event) {
    event.preventDefault();
    const query = this.inputTarget.value;
    this.fetchMovies(query)
  }
}

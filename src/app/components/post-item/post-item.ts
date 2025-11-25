import { Component, Input } from '@angular/core';
import { Post } from '../../services/post.service';

@Component({
  selector: 'app-post-item',
  template: `<div>
    <h5>{{ post.titre }}</h5>
    <p>{{ post.contenu }}</p>
  </div>`
})
export class PostItemComponent {
  @Input() post!: Post;
}

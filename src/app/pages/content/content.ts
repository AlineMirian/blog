import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuBarComponent } from '../../components/menu-bar/menu-bar';
import { dataFake } from '../../data/dataFake';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [MenuBarComponent, RouterLink],
  templateUrl: './content.html',
  styleUrl: './content.css'
})
export class ContentComponent implements OnInit {
  photoCover: string = '';
  contentTitle: string = '';
  contentDescription: string = '';
  contentCategory: string = '';
  private id: string | null = '0';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(value => {
      this.id = value.get('id');
      this.setValuesToComponent(this.id);
    });
  }

  setValuesToComponent(id: string | null) {
    const result = dataFake.filter(article => article.id === id)[0];
    
    if (result) {
      this.photoCover = result.photo;
      this.contentTitle = result.title;
      this.contentDescription = result.description;
      this.contentCategory = result.category;
    } else {
      this.router.navigate(['']);
    }
  }
}

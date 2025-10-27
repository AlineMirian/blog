import { Component } from '@angular/core';
import { SmallCardComponent } from "../../components/small-card/small-card";
import { BigCardComponent } from "../../components/big-card/big-card";
import { TitleComponent } from "../../components/title/title";
import { MenuBarComponent } from "../../components/menu-bar/menu-bar";

@Component({
  selector: 'app-home',
  imports: [SmallCardComponent, BigCardComponent, TitleComponent, MenuBarComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}

import { Component } from "@angular/core";

//decorator
//single line component without separate template with no css
@Component({
    selector:'app-home1',
    template: '<h1>Home 1 Component</h1>',
    standalone: false,
})

export class Home1Component{

}
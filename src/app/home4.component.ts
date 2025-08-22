import { Component } from "@angular/core";
//multiline component without separate template with single css class
//and no elaborative html

@Component({
    selector:'app-home4',
    template:`<div>
    <h1>Home 4 Component</h1>
    <p>Lorem Ipsum is simply dummy text of the printing and
     typesetting industry. Lorem Ipsum has been the industry's 
     standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
    </div>`,
    styles:[`h1{ background-color:yellow}`],
    standalone: false,
})

export class Home4Component{
    
}
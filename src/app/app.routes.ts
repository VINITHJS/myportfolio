import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';

import { SkillsComponent } from './skills/skills.component';
import { ContactComponent } from './contact/contact.component';
import { ServicesComponent } from './services/services.component';
import { FormsComponent } from './forms/forms.component';


export const routes: Routes = [
    {
    path:"",
    component:HomeComponent
    },
    {
    path:"about",
    component: AboutComponent    
    },
    
    {
        path:"skills",
        component: SkillsComponent
    },
    {
        path:"contact",
        component:ContactComponent
    },
    {
        path:"services",
        component:ServicesComponent
    },
    {
        path:"forms",
        component:FormsComponent
    }


];

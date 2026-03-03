// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-forms',
//   imports: [],
//   templateUrl: './forms.component.html',
//   styleUrl: './forms.component.css'
// })
// export class FormsComponent {

// }
// import { Component, inject } from '@angular/core';
// import { CommunicationService } from '../service-folder/service.service';

// @Component({
//   selector: 'app-form',
//   imports: [],
//   templateUrl: './form.component.html',
//   styleUrl: './form.component.css'
// })
// export class FormComponent {

//   private httpSvc = inject(CommunicationService)
//   openCV(): void {
//     const cvUrl = 'assets/Rahul-cv.pdf';
//     window.open(cvUrl, '_blank');
//   }

//   submitForm(){
//     this.httpSvc.sendEmail()
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css'
})
export class FormsComponent implements OnInit{

  contactUsForm !: FormGroup;
  formBuild = inject(FormBuilder);
  formSubmitted: boolean = false;
  ngOnInit(): void {
    this.contactUsForm = this.formBuild.group({
      name: ["Rahul", [Validators.required, Validators.minLength(7)]],
      phoneNumber: [, Validators.required],
      subject: [, Validators.required],
      email: [, [Validators.required, Validators.email]],
      message: []
    })
  }

  submitForm() {
    this.formSubmitted = true;
    console.log(this.contactUsForm.value)
  }

   user = {
    name: '',
    phoneNumber:'',
    email: '',
    subject:'',
    message:''
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', this.user);
      alert('Form submitted successfully!');
    } else {
      console.log('Form is invalid');
    }
  }

  onReset(form: any) {
    form.resetForm();
    this.user = {
    name: '',
    phoneNumber:'',
    email: '',
    subject:'',
    message:''
    };
  }

  openCV(): void {
    const cvUrl = 'assets/resume 2.pdf';
    window.open(cvUrl, '_blank');
  }
}
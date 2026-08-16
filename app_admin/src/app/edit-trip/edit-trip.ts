import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css',
})
export class EditTrip implements OnInit {
  public editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message: string = '';
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private tripDataService = inject(TripDataService);

  ngOnInit(): void {
    // Retrieve the trip code from local storage
    let tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      alert("Something went wrong. Couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (data: any) => {
        this.trip = data;
        // Populate the form with the trip data
        this.editForm.patchValue({
          _id: data[0]._id,
          code: data[0].code,
          name: data[0].name,
          length: data[0].length,
          start: data[0].start.split('T')[0],
          resort: data[0].resort,
          perPerson: data[0].perPerson,
          image: data[0].image,
          description: data[0].description,
        });
        if (!data) {
          this.message = 'There were no trips retrieved from the database.';
        } else {
          this.message = 'Trip: ' + tripCode + ' retrieved from the database.';
        }
        console.log(this.message);
      },
      error: (err: any) => {
        console.log('Error: ' + err);
      },
    });
  }

  public onSubmit(): void {
    this.submitted = true;
    if (this.editForm.valid) {
      this.tripDataService.updateTrip(this.editForm.value).subscribe({
        next: (data: any) => {
          console.log(data);
          this.router.navigate(['']);
        },
        error: (err: any) => {
          console.log('Error: ' + err);
        },
      });
    }
  }

  // get the form short name to access form fields
  get f() {
    return this.editForm.controls;
  }
}

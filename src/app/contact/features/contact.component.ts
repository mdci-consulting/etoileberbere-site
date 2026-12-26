import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { ReactiveFormsModule } from '@angular/forms';
import { SeoService } from '../../shared/seo.service';
import { ToastService } from '../../shared/toast.service';

@Component({
    selector: 'app-contact',
    standalone: true,
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ReactiveFormsModule]
})
export class ContactComponent implements OnInit {
    contactForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private http: HttpClient,
        private toastService: ToastService,
        private seoService: SeoService
    ) {
        this.contactForm = this.fb.group({
            name: ['', Validators.required],
            subject: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            message: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.seoService.updateMeta(
            'Contact - MDCI Consulting',
            'Contactez Youssef Massaoudi, consultant Full Stack Java/Angular.'
        );
    }

    sendMessage() {
        if (this.contactForm.invalid) {
            return;
        }

        const formData = this.contactForm.value;
        const formspreeEndpoint = 'https://formspree.io/f/mnnjeokb';

        this.http.post(formspreeEndpoint, formData).subscribe({
            next: () => {
                this.toastService.add({
                    severity: 'success',
                    summary: 'Envoyé',
                    detail: 'Formulaire envoyé avec succès !'
                });
                this.contactForm.reset();
            },
            error: () => {
                this.toastService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: "Une erreur est survenue lors de l'envoi."
                });
            }
        });
    }

    get f() {
        return this.contactForm.controls;
    }
}

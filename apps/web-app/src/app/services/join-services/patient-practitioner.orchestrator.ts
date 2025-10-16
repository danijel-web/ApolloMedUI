import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { PatientService, PatientDto } from '../patient/patient.service';
import { PractitionerService, PractitionerDto } from '../practitioner/practitioner.service';

export interface PatientPractitionerBundle {
    patient: PatientDto;
    practitioner: PractitionerDto;
}

@Injectable({ providedIn: 'root' })
export class PatientPractitionerOrchestrator {
    constructor(
        private readonly patientService: PatientService,
        private readonly practitionerService: PractitionerService
    ) { }

    getPatientAndPractitioners(
        patientId: string,
        practitionerUserId: string
    ): Observable<PatientPractitionerBundle> {
        return forkJoin({
            patient: this.patientService.getPatientBrief(patientId),
            practitioner: this.practitionerService.getPractitionerByUserId(practitionerUserId),
        });
    }

}

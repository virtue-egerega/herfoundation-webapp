Login 
    request body
        {
            "email": "john.doe+41@example.com",
            "password": "StrongPass123!",
            "authProvider": "self"
        }
    response {"status": "restricted"}
        {
            "id": "897d6da3-5d33-425f-8ad9-68d9d1b49770",
            "email": "timi1@timi.com",
            "isEmailVerified": false,
            "emailVisibility": true,
            "firstName": null,
            "middleName": null,
            "lastName": null,
            "phoneNumber": null,
            "avatar": null,
            "dateOfBirth": null,
            "gender": null,
            "address": null,
            "languagePreference": null,
            "lastLoginAt": "2025-10-07T10:50:12.604Z",
            "userType": "patient",
            "status": "active",
            "createdAt": "2025-09-23T20:05:24.990Z",
            "updatedAt": "2025-10-07T10:50:12.614Z",
            "deletedAt": null,
            "deletedBy": null,
            "deleteReason": null,
            "doctor": null,
            "patient":null,
            "admin": {
                "id": "897d6da3-5d33-425f-8ad9-68d9d1b49770",
                "emergencyContact": null,
                "height": null,
                "weight": null,
                "bmi": null,
                "bloodType": null,
                "genotype": null,
                "allergies": [],
                "chronicConditions": [],
                "averagePeriodLength": null,
                "cyclePattern": null
            },
            "authProvider": [],
            "accesstoken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijg5N2Q2ZGEzLTVkMzMtNDI1Zi04YWQ5LTY4ZDlkMWI0OTc3MCIsImVtYWlsIjoidGltaTFAdGltaS5jb20iLCJnZW5kZXIiOm51bGwsInVzZXJUeXBlIjoicGF0aWVudCIsInN0YXR1cyI6ImFjdGl2ZSIsImlzRW1haWxWZXJpZmllZCI6ZmFsc2UsImlhdCI6MTc1OTk1NjQyMSwiZXhwIjoxNzU5OTYwMDIxfQ.MvZaZ9MiIx-q4dNk6hcX75fjZ6j4hkFvsjEPoCf6dIM"
        }
Create admin
    request body
        {
            "email": "john.doe+1@example.com",
            "password": "StrongPass123!",
            "userType": "admin",
            "isEmailVerified": false,
            "authProvider": "self"
        }
    response
        {
            "id": "c89468e1-d4ce-4c15-bb48-03fef51ba4d2",
            "email": "john.doe+1@example.com",
            "isEmailVerified": false,
            "firstName": null,
            "middleName": null,
            "lastName": null,
            "phoneNumber": null,
            "avatar": null,
            "dateOfBirth": null,
            "gender": null,
            "address": null,
            "languagePreference": null,
            "lastLoginAt": null,
            "userType": "patient",
            "status": "active",
            "createdAt": "2025-09-10T14:21:28.441Z",
            "updatedAt": "2025-09-10T14:21:28.441Z",
            "deletedAt": null,
            "deletedBy": null,
            "deleteReason": null
        }

Get all users list
    authorization (Bearer token)
    request list query params
        {limit=10&offset=0&userType=doctor}
        usertype: doctor, patient, admin
    response 
        {
            "count": 1,
            "data": [
                {
                    "id": "e63e442e-2459-47c9-9cca-24f3693bb48b",
                    "email": "timi4@timi.com",
                    "isEmailVerified": false,
                    "emailVisibility": true,
                    "firstName": null,
                    "middleName": null,
                    "lastName": null,
                    "phoneNumber": null,
                    "avatar": null,
                    "dateOfBirth": null,
                    "gender": null,
                    "address": null,
                    "languagePreference": null,
                    "lastLoginAt": "2025-10-13T11:50:39.586Z",
                    "userType": "doctor",
                    "password": "$2b$10$/FdC2eDW0Bsxppvf.Fdlz.VyRYhMTmVNF6IdCMJwrvndQl6ajOzWG",
                    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImU2M2U0NDJlLTI0NTktNDdjOS05Y2NhLTI0ZjM2OTNiYjQ4YiIsImlhdCI6MTc2MDM1NjIzOSwiZXhwIjoxNzYwOTYxMDM5fQ.H6s_LOx-dirT-CIAXUGs6WJWi-ynize2FPDsv3A6vbE",
                    "status": "restricted",
                    "createdAt": "2025-10-13T07:26:40.294Z",
                    "updatedAt": "2025-10-13T11:50:39.588Z",
                    "deletedAt": null,
                    "deletedBy": null,
                    "deleteReason": null
                }
            ]
        }

Consultations
    authorization (Bearer token)
    request list query params
        {limit=10&offset=0}
    response
        {
            "count": 16,
            "data": [
                {
                    "id": "adcbe5ec-a3a4-49da-8776-bac418a96d6f",
                    "doctorId": null,
                    "patientId": "81adfc4f-f6fc-4de0-8053-95c812d89177",
                    "symptoms": [
                        " headache",
                        "fatigue"
                    ],
                    "otherInformation": null,
                    "doctorsNotes": null,
                    "uploads": [
                        "https://res.cloudinary.com/drgfyyudt/image/upload/v1759935477/her-gyno-app/consultationsFiles/ogqnwmtoi1gy7z5ew7mr.pdf",
                        "https://res.cloudinary.com/drgfyyudt/image/upload/v1759935482/her-gyno-app/consultationsFiles/rgcgyswlvnxnahtamqmg.png"
                    ],
                    "previousDoctors": [],
                    "status": "pending",
                    "consultationType": "new",
                    "createdAt": "2025-10-08T14:58:04.608Z",
                    "updatedAt": "2025-10-08T14:58:04.608Z",
                    "deletedAt": null,
                    "deletedBy": null,
                    "deleteReason": null,
                    "rating": null,
                    "remark": null
                }
            ]
        }
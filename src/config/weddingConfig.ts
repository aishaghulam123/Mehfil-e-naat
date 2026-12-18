export interface WeddingConfig {
  bismillahArabic: string;
  familyLine: string;
  openingMessage: string;
  groomName: string;
  dateRevealTitle: string;
  dateRevealInstruction: string;
  weddingDateDisplay: string;
  weddingDay: string;
  venueName: string;
  venueLandmark: string;
  venueLabel: string;
  venueAddress: string;
  googleMapsUrl: string;
  targetIsoDate: string;
  programmeTitle: string;
  programme: { time: string; title: string; note: string; kind?: 'sehra' }[];
  closingHeadline: string;
  closingMessage: string;
}

export const weddingConfig: WeddingConfig = {
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  familyLine:
    'With the blessings of Almighty Allah, Mr. & Mrs. Irfan Navadia and family cordially invite you to a blessed Mehfil-e-Naat on the joyous occasion of the wedding of their beloved son',
  openingMessage:
    'Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, send blessings upon him and much salutation.',
  groomName: 'Muhammad Huzaifa',
  dateRevealTitle: 'Mehfil-e-Naat',
  dateRevealInstruction: 'Touch the doors to unveil the Mehfil-e-Naat date & time',
  weddingDateDisplay: '27th December 2026',
  weddingDay: 'Sunday',
  venueName: 'Residence of Mr. Irfan Navadia',
  venueLandmark: 'Groom\'s Home',
  venueLabel: 'Venue',
  venueAddress: 'Flat 405, Al Mustafa homes,Garden East, Karachi',
  googleMapsUrl:
    'https://www.google.com/maps/place/V2JP%2BC9H+Al+Mustafa+Homes,+Shahani+St,+near+Adamjee+science+college,+Garden+East+Soldier+Bazaar,+Karachi/data=!4m2!3m1!1s0x3eb33f006be0f367:0x3778fc430b0dcc6!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjUwLjEYACDXggMqYyw5NDIwNzM5NCwxMDA4NDgxMDIsMTAwODI1MDI1LDEwMDgyNzk3NSwxMDA4MzgzNTksMTIxODE2NDYxLDEwMDg1MDM2MiwxMDA4NDU5MzgsMTAwODQ3NDQ1LDEwMDg0Nzg2M0ICUEs%3D&skid=d2fb0e92-e721-489e-ac53-49ff51730557&g_st=aw',
  targetIsoDate: '2026-12-27T21:00:00',
  programmeTitle: 'Programme of the Evening',
  programme: [
    { time: '9:00 PM', title: 'Mehfil-e-Naat', note: 'Recitation of Naat Sharif' },
    { time: 'After Naat', title: 'Sehra of the Groom', note: '', kind: 'sehra' },
    { time: '11:00 PM', title: 'Dinner', note: 'Dinner will be served to all our esteemed guests' },
  ],
  closingHeadline: 'Remember Us in Your Duas',
  closingMessage:
    'May Allah keep both families happy, united, and blessed with His endless mercy and love. Ameen.',
};

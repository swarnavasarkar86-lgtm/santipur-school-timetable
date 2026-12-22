/* =====================================================================
   Santipur Public School — Timetable & Substitution Desk
   Script: src/app.js (Plain UTF-8 JavaScript — Safe to edit in Notepad)
   Created by Sarkar Industries | CBSE Aff. No. 2430407 | Session 2026-27
   Storage Key: spstt_state_v1 (browser localStorage)
   ===================================================================== */

/* ====================================================================
   SANTIPUR PUBLIC SCHOOL — Digital Timetable & Substitution Engine
   In-place upgrade preserving complete RAW dataset & spstt_state_v1.
   ==================================================================== */
(function(){
"use strict";

const RAW = {
  "school": {
    "name": "SANTIPUR PUBLIC SCHOOL",
    "cbse": "2430407",
    "session": "2026-27"
  },
  "days": [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
  ],
  "weekdayPeriods": [
    {
      "id": "assembly",
      "label": "Assembly",
      "start": "08:40",
      "end": "08:50",
      "teaching": false,
      "coverable": false
    },
    {
      "id": "zero",
      "label": "Zero Period",
      "start": "08:50",
      "end": "09:00",
      "teaching": false,
      "coverable": false
    },
    {
      "id": "p1",
      "label": "1",
      "start": "09:00",
      "end": "09:40",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p2",
      "label": "2",
      "start": "09:40",
      "end": "10:20",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p3",
      "label": "3",
      "start": "10:20",
      "end": "11:00",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "recess",
      "label": "RECESS",
      "start": "11:00",
      "end": "11:30",
      "teaching": false,
      "coverable": false
    },
    {
      "id": "p4",
      "label": "4",
      "start": "11:30",
      "end": "12:10",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p5",
      "label": "5",
      "start": "12:10",
      "end": "12:50",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p6",
      "label": "6",
      "start": "12:50",
      "end": "13:30",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p7",
      "label": "7",
      "start": "13:30",
      "end": "14:10",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "ctp",
      "label": "CTP",
      "start": "14:10",
      "end": "14:20",
      "teaching": false,
      "coverable": false
    }
  ],
  "saturdayPeriods": [
    {
      "id": "assembly",
      "label": "Assembly",
      "start": "10:45",
      "end": "10:55",
      "teaching": false,
      "coverable": false
    },
    {
      "id": "zero",
      "label": "Zero",
      "start": "10:55",
      "end": "11:00",
      "teaching": false,
      "coverable": false
    },
    {
      "id": "p1",
      "label": "1",
      "start": "11:00",
      "end": "11:40",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p2",
      "label": "2",
      "start": "11:40",
      "end": "12:20",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p3",
      "label": "3",
      "start": "12:20",
      "end": "13:00",
      "teaching": true,
      "coverable": true
    },
    {
      "id": "p4",
      "label": "4",
      "start": "13:00",
      "end": "13:40",
      "teaching": true,
      "coverable": true
    }
  ],
  "aliases": {
    "SI": "soudio_indra",
    "S.I.": "soudio_indra",
    "SG": "sanchita_goswami",
    "S GOSWAMI": "sanchita_goswami",
    "S.GOSWAMI": "sanchita_goswami",
    "MP": "mousumi_paul",
    "AB": "aindrila_basu",
    "A.B.": "aindrila_basu",
    "MK": "modhusudan_karmakar",
    "RN": "rajib_nandi",
    "PJ": "panchanan_jana",
    "BS": "b_sardar",
    "B.SARDAR": "b_sardar",
    "DK": "dk",
    "SS": "ss",
    "DD": "debjani_dewanjee",
    "D.DAS": "d_das",
    "RM": "rm",
    "R.M.": "rm",
    "AS": "as",
    "DC": "dc",
    "SB": "sb",
    "S.B.": "sb",
    "SDS": "sds",
    "CR": "c_roy",
    "C.ROY": "c_roy",
    "MG": "madhurima_goswami",
    "AM": "am",
    "T.PAUL": "t_paul",
    "B.SAHA": "b_saha",
    "R.ROY": "r_roy",
    "R ROY": "r_roy",
    "I.GUPTA": "i_gupta",
    "PRATIMA MA'AM": "pratima_maam",
    "SUTAPA MA'AM": "ds_beng",
    "SANGHITA MA'AM": "sanghita_maam",
    "PRINCIPAL": "principal",
    "S.BISWAS": "s_biswas",
    "R.P.": "rp",
    "SD": "ds_beng",
    "DS": "ds_debojyoti",
    "DD.H": "debjani_dewanjee",
    "D.DEWANJEE": "debjani_dewanjee",
    "AP": "aparabita_mukherjee"
  },
  "teachers": {
    "soudio_indra": {
      "name": "Soudio Indra"
    },
    "sanchita_goswami": {
      "name": "Sanchita Goswami"
    },
    "mousumi_paul": {
      "name": "Mousumi Paul"
    },
    "aindrila_basu": {
      "name": "Aparna Basak"
    },
    "modhusudan_karmakar": {
      "name": "Modhusudan Karmakar"
    },
    "rajib_nandi": {
      "name": "Rajib Nandi"
    },
    "panchanan_jana": {
      "name": "Panchanan Jana"
    },
    "b_sardar": {
      "name": "Bishwanath Sardar"
    },
    "dk": {
      "name": "Dipmita Karmakar"
    },
    "ss": {
      "name": "Subhadeep Shina"
    },
    "d_das": {
      "name": "Dipa Das"
    },
    "rm": {
      "name": "Rajkumar Mondol"
    },
    "as": {
      "name": "Arup Sarkar"
    },
    "dc": {
      "name": "Dippanita Chakrabarti"
    },
    "sb": {
      "name": "Sitesh Basak"
    },
    "sds": {
      "name": "Sadhin Sil"
    },
    "c_roy": {
      "name": "Chiranjit Roy"
    },
    "madhurima_goswami": {
      "name": "Madhurima Math Goswami"
    },
    "ds_beng": {
      "name": "Sutapa Das"
    },
    "am": {
      "name": "AM"
    },
    "t_paul": {
      "name": "Tania Paul"
    },
    "b_saha": {
      "name": "Bishwanath Saha"
    },
    "r_roy": {
      "name": "Rimpa Roy"
    },
    "i_gupta": {
      "name": "Isha Gupta"
    },
    "pratima_maam": {
      "name": "Pratima"
    },
    "sanghita_maam": {
      "name": "Sanghita"
    },
    "principal": {
      "name": "Riya Bannerjee"
    },
    "s_biswas": {
      "name": "Shreya Biswas"
    },
    "rp": {
      "name": "Rittik Parui"
    },
    "ds_debojyoti": {
      "name": "Debojyoti Sadhukhan"
    },
    "soumya_ghosh": {
      "name": "Soumya Ghosh"
    },
    "debjani_dewanjee": {
      "name": "Debjani Dewanjee"
    },
    "aparabita_mukherjee": {
      "name": "Aparajita Mukherjee"
    },
    "paramita": {
      "name": "Paramita"
    }
  },
  "classMeta": [
    [
      "I-Maitree",
      "Class I — Maitree",
      "I"
    ],
    [
      "I-Samya",
      "Class I — Samya",
      "I"
    ],
    [
      "II-Maitree",
      "Class II — Maitree",
      "II"
    ],
    [
      "II-Samya",
      "Class II — Samya",
      "II"
    ],
    [
      "III-Maitree",
      "Class III — Maitree",
      "III"
    ],
    [
      "III-Samya",
      "Class III — Samya",
      "III"
    ],
    [
      "IV-Maitree",
      "Class IV — Maitree",
      "IV"
    ],
    [
      "IV-Samya",
      "Class IV — Samya",
      "IV"
    ],
    [
      "V",
      "Class V",
      "V"
    ],
    [
      "VI",
      "Class VI",
      "VI"
    ],
    [
      "VII",
      "Class VII",
      "VII"
    ],
    [
      "VIII",
      "Class VIII",
      "VIII"
    ],
    [
      "IX",
      "Class IX",
      "IX"
    ],
    [
      "X",
      "Class X",
      "X"
    ]
  ],
  "routines": {
    "I-Maitree": {
      "homeroom": "soudio_indra",
      "Mon": {
        "p1": {
          "subject": "MATH",
          "code": "SI"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "BENG",
          "code": "SG"
        },
        "p4": {
          "subject": "AE",
          "code": "DK"
        },
        "p5": {
          "subject": "EVS",
          "code": "AB"
        },
        "p6": {
          "subject": "LIB",
          "code": "SS"
        }
      },
      "Tue": {
        "p1": {
          "subject": "MATH",
          "code": "SI"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "PHE",
          "code": "BS"
        },
        "p4": {
          "subject": "COMP",
          "code": "DK"
        },
        "p5": {
          "subject": "EVS",
          "code": "AB"
        },
        "p6": {
          "subject": "HW",
          "code": "AM"
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "SI"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "BENG",
          "code": "SG"
        },
        "p4": {
          "subject": "EVS",
          "code": "AB"
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p6": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "MATH",
          "code": "SI"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "BENG",
          "code": "SG"
        },
        "p4": {
          "subject": "EVS",
          "code": "AB"
        },
        "p5": {
          "subject": "READING",
          "code": "DS"
        },
        "p6": {
          "subject": "L.SKILL",
          "code": "SS"
        }
      },
      "Fri": {
        "p1": {
          "subject": "MATH",
          "code": "SI"
        },
        "p2": {
          "subject": "WE",
          "code": "SG",
          "span": 2
        },
        "p3": {
          "subject": "WE",
          "code": "SG",
          "covered": true
        },
        "p4": {
          "subject": "GK",
          "code": "SS"
        },
        "p5": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p6": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "Sat": {
        "p1": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p2": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p3": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p4": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "note": "Saturday routine not present in source PDF (Classes I-II have no Saturday row). Wed/Fri verified against source PDF: Wed P5-P6 DDMR, Fri P2-P3 WE, Fri P4 GK, Fri P5-P6 HAPPY HOURS (merged cells span both periods in the PDF)."
    },
    "I-Samya": {
      "homeroom": "sanchita_goswami",
      "Mon": {
        "p1": {
          "subject": "ENG",
          "code": "SG"
        },
        "p2": {
          "subject": "MATH",
          "code": "SI"
        },
        "p3": {
          "subject": "EVS",
          "code": "AB"
        },
        "p4": {
          "subject": "BENG",
          "code": "SG"
        },
        "p5": {
          "subject": "AE",
          "code": "DK"
        },
        "p6": {
          "subject": "READING",
          "code": "DS"
        }
      },
      "Tue": {
        "p1": {
          "subject": "ENG",
          "code": "SG"
        },
        "p2": {
          "subject": "MATH",
          "code": "SI"
        },
        "p3": {
          "subject": "EVS",
          "code": "AB"
        },
        "p4": {
          "subject": "PHE",
          "code": "T.PAUL"
        },
        "p5": {
          "subject": "LIB",
          "code": "SS"
        },
        "p6": {
          "subject": "COMP",
          "code": "DK"
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "SG"
        },
        "p2": {
          "subject": "MATH",
          "code": "SI"
        },
        "p3": {
          "subject": "EVS",
          "code": "AB"
        },
        "p4": {
          "subject": "BENG",
          "code": "SG"
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p6": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "ENG",
          "code": "SG"
        },
        "p2": {
          "subject": "MATH",
          "code": "SI"
        },
        "p3": {
          "subject": "EVS",
          "code": "AB"
        },
        "p4": {
          "subject": "GK",
          "code": "SS"
        },
        "p5": {
          "subject": "L.SKILL",
          "code": "SG"
        },
        "p6": {
          "subject": "HW",
          "code": "DK"
        }
      },
      "Fri": {
        "p1": {
          "subject": "ENG",
          "code": "SG"
        },
        "p2": {
          "subject": "WE",
          "code": "DK",
          "span": 2
        },
        "p3": {
          "subject": "WE",
          "code": "DK",
          "covered": true
        },
        "p4": {
          "subject": "BENG",
          "code": "SG"
        },
        "p5": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p6": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "Sat": {
        "p1": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p2": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p3": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p4": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "note": "Saturday routine not present in source PDF (Classes I-II have no Saturday row). Wed/Fri verified against source PDF: Wed P5-P6 DDMR, Fri P2-P3 WE, Fri P4 BENG, Fri P5-P6 HAPPY HOURS (merged cells span both periods in the PDF)."
    },
    "II-Maitree": {
      "homeroom": "mousumi_paul",
      "Mon": {
        "p1": {
          "subject": "EVS",
          "code": "AB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MP"
        },
        "p3": {
          "subject": "BENG",
          "code": "MP"
        },
        "p4": {
          "subject": "MATH",
          "code": "AM"
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true
        },
        "p6": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "EVS",
          "code": "AB"
        },
        "p2": {
          "subject": "AE",
          "code": "DK"
        },
        "p3": {
          "subject": "BENG",
          "code": "MP"
        },
        "p4": {
          "subject": "MATH",
          "code": "AM"
        },
        "p5": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p6": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "MP"
        },
        "p2": {
          "subject": "ENG",
          "code": "MP"
        },
        "p3": {
          "subject": "BENG",
          "code": "MP"
        },
        "p4": {
          "subject": "MATH",
          "code": "AM"
        },
        "p5": {
          "subject": "LIB",
          "code": "SS"
        },
        "p6": {
          "subject": "WE",
          "code": "AM"
        }
      },
      "Thu": {
        "p1": {
          "subject": "EVS",
          "code": "AB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MP"
        },
        "p3": {
          "subject": "COMP",
          "code": "DK"
        },
        "p4": {
          "subject": "MATH",
          "code": "AM"
        },
        "p5": {
          "subject": "READING",
          "code": "PRATIMA MA'AM"
        },
        "p6": {
          "subject": "GK",
          "code": "SG"
        }
      },
      "Fri": {
        "p1": {
          "subject": "EVS",
          "code": "AB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MP"
        },
        "p3": {
          "subject": "BENG",
          "code": "MP"
        },
        "p4": {
          "subject": "HW",
          "code": "AM"
        },
        "p5": {
          "subject": "PHE",
          "code": "BS"
        },
        "p6": {
          "subject": "L.SKILL",
          "code": "SUTAPA MA'AM"
        }
      },
      "Sat": {
        "p1": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p2": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p3": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p4": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "note": "Saturday not present in source. Mon P5/P6 and Tue P5/P6 blanks: DDMR/HAPPY HOURS placement is a best-effort guess from trailing out-of-order tokens in source PDF — verify via Paste/Edit Routines."
    },
    "II-Samya": {
      "homeroom": "aindrila_basu",
      "Mon": {
        "p1": {
          "subject": "BENG",
          "code": "MP"
        },
        "p2": {
          "subject": "EVS",
          "code": "AB"
        },
        "p3": {
          "subject": "MATH",
          "code": "AM"
        },
        "p4": {
          "subject": "ENG",
          "code": "MP"
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true
        },
        "p6": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "BENG",
          "code": "MP"
        },
        "p2": {
          "subject": "EVS",
          "code": "AB"
        },
        "p3": {
          "subject": "MATH",
          "code": "AM"
        },
        "p4": {
          "subject": "LIB",
          "code": "SS"
        },
        "p5": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p6": {
          "subject": "HAPPY HOURS",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "AM"
        },
        "p2": {
          "subject": "EVS",
          "code": "AB"
        },
        "p3": {
          "subject": "COMP",
          "code": "RM"
        },
        "p4": {
          "subject": "ENG",
          "code": "MP"
        },
        "p5": {
          "subject": "L.SKILL",
          "code": "MG"
        },
        "p6": {
          "subject": "READING",
          "code": "B.SAHA"
        }
      },
      "Thu": {
        "p1": {
          "subject": "BENG",
          "code": "MP"
        },
        "p2": {
          "subject": "EVS",
          "code": "AB"
        },
        "p3": {
          "subject": "MATH",
          "code": "AM"
        },
        "p4": {
          "subject": "BENG",
          "code": "MP"
        },
        "p5": {
          "subject": "AE",
          "code": "DK"
        },
        "p6": {
          "subject": "PHE",
          "code": "BS"
        }
      },
      "Fri": {
        "p1": {
          "subject": "BENG",
          "code": "MP"
        },
        "p2": {
          "subject": "GK",
          "code": "SS"
        },
        "p3": {
          "subject": "MATH",
          "code": "AM"
        },
        "p4": {
          "subject": "HW",
          "code": "MG"
        },
        "p5": {
          "subject": "ENG",
          "code": "MP"
        },
        "p6": {
          "subject": "WE",
          "code": "SG"
        }
      },
      "Sat": {
        "p1": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p2": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p3": {
          "subject": null,
          "code": null,
          "blank": true
        },
        "p4": {
          "subject": null,
          "code": null,
          "blank": true
        }
      },
      "note": "Saturday not present in source. Mon P5/P6, Tue P5/P6 blanks: DDMR/HAPPY HOURS placement reconstructed — verify."
    },
    "III-Maitree": {
      "homeroom": "modhusudan_karmakar",
      "Mon": {
        "p1": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p2": {
          "subject": "MENTAL MATH",
          "code": "RM"
        },
        "p3": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p4": {
          "subject": "HW",
          "code": "SUTAPA MA'AM"
        },
        "p5": {
          "subject": "ENG Grammar",
          "code": "PJ"
        },
        "p6": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p7": {
          "subject": "EVS",
          "code": "AS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p2": {
          "subject": "LIB",
          "code": "SS"
        },
        "p3": {
          "subject": "L.SKILL",
          "code": "MG"
        },
        "p4": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p5": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p6": {
          "subject": "READING",
          "code": "PRATIMA MA'AM"
        },
        "p7": {
          "subject": "EVS",
          "code": "AS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "MK"
        },
        "p2": {
          "subject": "PHE",
          "code": "BS"
        },
        "p3": {
          "subject": "ENG Grammar",
          "code": "PJ"
        },
        "p4": {
          "subject": "EVS",
          "code": "AS"
        },
        "p5": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "MENTAL MATH",
          "code": "MK"
        },
        "p2": {
          "subject": "WE",
          "code": "DK"
        },
        "p3": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p4": {
          "subject": "EVS",
          "code": "AS"
        },
        "p5": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p6": {
          "subject": "COMP",
          "code": "RM"
        },
        "p7": {
          "subject": "GK",
          "code": "PJ"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p2": {
          "subject": "COMP",
          "code": "RM"
        },
        "p3": {
          "subject": "ENG Work Book",
          "code": "PJ"
        },
        "p4": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "p6": {
          "subject": "AE",
          "code": "DK"
        },
        "p7": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p2": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p3": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p4": {
          "subject": "EVS",
          "code": "AS"
        }
      },
      "note": "Wed/Fri/Saturday verified against source PDF: Wed P6-P7 CLUB ACTIVITY (merged), Fri P4-P5 DDMR (merged), Fri P6 AE, Fri P7 BENG Text SUTAPA MA'AM."
    },
    "III-Samya": {
      "homeroom": "as",
      "Mon": {
        "p1": {
          "subject": "EVS",
          "code": "AS"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p3": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p4": {
          "subject": "ENG Grammar",
          "code": "PJ"
        },
        "p5": {
          "subject": "LIB",
          "code": "SS"
        },
        "p6": {
          "subject": "GK",
          "code": "MG"
        },
        "p7": {
          "subject": "AE",
          "code": "DK"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "EVS",
          "code": "AS"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p3": {
          "subject": "MENTAL MATH",
          "code": "MK"
        },
        "p4": {
          "subject": "L.SKILL",
          "code": "DS"
        },
        "p5": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p6": {
          "subject": "WE",
          "code": "SG"
        },
        "p7": {
          "subject": "READING",
          "code": "D.DAS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "AS"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p3": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p4": {
          "subject": "HW",
          "code": "MG"
        },
        "p5": {
          "subject": "ENG Grammar",
          "code": "PJ"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "EVS",
          "code": "AS"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p3": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p4": {
          "subject": "MENTAL MATH",
          "code": "MK"
        },
        "p5": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p6": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p7": {
          "subject": "COMP",
          "code": "RM"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "EVS",
          "code": "AS"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        },
        "p3": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p4": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "p6": {
          "subject": "COMP",
          "code": "RM"
        },
        "p7": {
          "subject": "ENG Work Book",
          "code": "PJ"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "EVS",
          "code": "AS"
        },
        "p2": {
          "subject": "PHE",
          "code": "BS"
        },
        "p3": {
          "subject": "ENG Course Book",
          "code": "PJ"
        },
        "p4": {
          "subject": "BENG Text",
          "code": "SUTAPA MA'AM"
        }
      },
      "note": "Homeroom 'AS' = Arup Sarkar per source header, but alias table maps AS->AS (unresolved). Recommend merging 'as' -> 'Arup Sarkar' in Alias Manager after verification. Tue P4 'DS' is bucketed as ds_other (unresolved), NOT auto-merged with Sutapa Das."
    },
    "IV-Maitree": {
      "homeroom": "dc",
      "Mon": {
        "p1": {
          "subject": "EVS",
          "code": "DC"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p3": {
          "subject": "AE",
          "code": "DK"
        },
        "p4": {
          "subject": "COMP",
          "code": "MK"
        },
        "p5": {
          "subject": "LSKILL",
          "code": "SG"
        },
        "p6": {
          "subject": "MATH",
          "code": "RN"
        },
        "p7": {
          "subject": "ENG",
          "code": "MG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "EVS",
          "code": "DC"
        },
        "p2": {
          "subject": "BENG Grammar",
          "code": "SB"
        },
        "p3": {
          "subject": "GK",
          "code": "PJ"
        },
        "p4": {
          "subject": "ENG",
          "code": "MG"
        },
        "p5": {
          "subject": "MATH",
          "code": "RN"
        },
        "p6": {
          "subject": "COMP",
          "code": "RM"
        },
        "p7": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "DC"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p3": {
          "subject": "ENG",
          "code": "MG"
        },
        "p4": {
          "subject": "MATH",
          "code": "RN"
        },
        "p5": {
          "subject": "READING",
          "code": "PRATIMA MA'AM"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "EVS",
          "code": "DC"
        },
        "p2": {
          "subject": "BENG Grammar",
          "code": "SB"
        },
        "p3": {
          "subject": "PHE",
          "code": "BS"
        },
        "p4": {
          "subject": "ENG",
          "code": "MG"
        },
        "p5": {
          "subject": "LIB",
          "code": "SS"
        },
        "p6": {
          "subject": "HW",
          "code": "MP"
        },
        "p7": {
          "subject": "MATH",
          "code": "RN"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "EVS",
          "code": "DC"
        },
        "p2": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p3": {
          "subject": "MATH",
          "code": "RN"
        },
        "p4": {
          "subject": "DDRM",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p5": {
          "subject": "DDRM",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "p6": {
          "subject": "ENG",
          "code": "MG"
        },
        "p7": {
          "subject": "WE",
          "code": "SG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "EVS",
          "code": "DC"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "ENG",
          "code": "MG"
        },
        "p4": {
          "subject": "BENG Grammar",
          "code": "SB"
        }
      },
      "note": "'DC' confirmed as Dippanita Chakrabarti."
    },
    "IV-Samya": {
      "homeroom": "sb",
      "Mon": {
        "p1": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "GK",
          "code": "PJ"
        },
        "p4": {
          "subject": "EVS",
          "code": "SDS"
        },
        "p5": {
          "subject": "MATH",
          "code": "RN"
        },
        "p6": {
          "subject": "READING",
          "code": "I.GUPTA"
        },
        "p7": {
          "subject": "COMP",
          "code": "RM"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "BENG Grammar",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "MATH",
          "code": "RN"
        },
        "p4": {
          "subject": "WE",
          "code": "SG"
        },
        "p5": {
          "subject": "EVS",
          "code": "SDS"
        },
        "p6": {
          "subject": "PHE",
          "code": "BS"
        },
        "p7": {
          "subject": "L.SKILL",
          "code": "SS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "EVS",
          "code": "SDS"
        },
        "p4": {
          "subject": "LIB",
          "code": "SS"
        },
        "p5": {
          "subject": "MATH",
          "code": "RN"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "EVS",
          "code": "SDS"
        },
        "p4": {
          "subject": "AE",
          "code": "DK"
        },
        "p5": {
          "subject": "COMP",
          "code": "RM"
        },
        "p6": {
          "subject": "MATH",
          "code": "RN"
        },
        "p7": {
          "subject": "BENG Grammar",
          "code": "SB"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "BENG Text",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "HW",
          "code": "PRATIMA MA'AM"
        },
        "p4": {
          "subject": "DDRM",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p5": {
          "subject": "DDRM",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "p6": {
          "subject": "MATH",
          "code": "RN"
        },
        "p7": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "BENG Grammar",
          "code": "SB"
        },
        "p2": {
          "subject": "ENG",
          "code": "MG"
        },
        "p3": {
          "subject": "EVS",
          "code": "SDS"
        },
        "p4": {
          "subject": "MATH",
          "code": "RN"
        }
      },
      "note": "'SB' matches homeroom teacher Shitesh Chandra Basak — recommend confirming/merging in Alias Manager."
    },
    "V": {
      "homeroom": "madhurima_goswami",
      "Mon": {
        "p1": {
          "subject": "ENG",
          "code": "MG"
        },
        "p2": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "PHE",
          "code": "T.PAUL"
        },
        "p4": {
          "subject": "BENG",
          "code": "SB"
        },
        "p5": {
          "subject": "L.SKILL",
          "code": "MG"
        },
        "p6": {
          "subject": "EVS",
          "code": "DC"
        },
        "p7": {
          "subject": "GK",
          "code": "D.DAS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "ENG",
          "code": "MG"
        },
        "p2": {
          "subject": "MENTAL MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "LIB",
          "code": "SS"
        },
        "p4": {
          "subject": "BENG",
          "code": "SB"
        },
        "p5": {
          "subject": "READING",
          "code": "MG"
        },
        "p6": {
          "subject": "EVS",
          "code": "DC"
        },
        "p7": {
          "subject": "COMP",
          "code": "RM"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "MG"
        },
        "p2": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "AE",
          "code": "DK"
        },
        "p4": {
          "subject": "BENG",
          "code": "SB"
        },
        "p5": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "ENG",
          "code": "MG"
        },
        "p2": {
          "subject": "MENTAL MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "HW",
          "code": "SS"
        },
        "p4": {
          "subject": "BENG",
          "code": "SB"
        },
        "p5": {
          "subject": "COMP",
          "code": "MK"
        },
        "p6": {
          "subject": "EVS",
          "code": "DC"
        },
        "p7": {
          "subject": "WE",
          "code": "SG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "ENG",
          "code": "MG"
        },
        "p2": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p4": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p5": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "p6": {
          "subject": "EVS",
          "code": "DC"
        },
        "p7": {
          "subject": "ENG",
          "code": "MG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "ENG",
          "code": "MG"
        },
        "p2": {
          "subject": "JUNIOR MATH",
          "code": "MK"
        },
        "p3": {
          "subject": "BENG",
          "code": "SB"
        },
        "p4": {
          "subject": "EVS",
          "code": "DC"
        }
      },
      "note": ""
    },
    "VI": {
      "homeroom": "ds_debojyoti",
      "Mon": {
        "p1": {
          "subject": "ENG Grammar",
          "code": "DS"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "BIO",
          "code": "DC"
        },
        "p4": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p5": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p6": {
          "subject": "PHE",
          "code": "BS"
        },
        "p7": {
          "subject": "HIST",
          "code": "DS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "ENG Course Book",
          "code": "DS"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "GEO",
          "code": "AS"
        },
        "p4": {
          "subject": "P.SCI",
          "code": "CR"
        },
        "p5": {
          "subject": "COMP",
          "code": "MK"
        },
        "p6": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p7": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "ENG Course Book",
          "code": "DS"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "LSKILL",
          "code": "PRINCIPAL"
        },
        "p4": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p5": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "ENG Grammar",
          "code": "DS"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "GEO",
          "code": "AS"
        },
        "p4": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p5": {
          "subject": "GK",
          "code": "SG"
        },
        "p6": {
          "subject": "P.SCI",
          "code": "CR"
        },
        "p7": {
          "subject": "HIST",
          "code": "DS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "ENG Course Book",
          "code": "DS"
        },
        "p2": {
          "subject": "MATH",
          "code": "RN"
        },
        "p3": {
          "subject": "BIO",
          "code": "DC"
        },
        "p4": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p5": {
          "subject": "LIB",
          "code": "SS"
        },
        "p6": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "ENG Work Book",
          "code": "DS"
        },
        "p2": {
          "subject": "AE",
          "code": "DK"
        },
        "p3": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p4": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "note": "Homeroom teacher is 'Debojyoti Sadhukhan' per source header, but the subject code 'DS' used across the grid (ENG/HIST) is bucketed as ds_other (unresolved) per the spec's own flagged ambiguity, NOT auto-matched to the homeroom name. Verify and merge manually."
    },
    "VII": {
      "homeroom": "ds_beng",
      "Mon": {
        "p1": {
          "subject": "BENG Sahitya Prosango",
          "code": "SD"
        },
        "p2": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p3": {
          "subject": "ENG Grammar",
          "code": "DS"
        },
        "p4": {
          "subject": "GEO",
          "code": "AS"
        },
        "p5": {
          "subject": "COMP",
          "code": "MK"
        },
        "p6": {
          "subject": "GK",
          "code": "B.SAHA"
        },
        "p7": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "BENG",
          "code": "SD"
        },
        "p2": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p3": {
          "subject": "ENG Course Book",
          "code": "DS"
        },
        "p4": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "p5": {
          "subject": "AE",
          "code": "DK"
        },
        "p6": {
          "subject": "P.SC",
          "code": "CR"
        },
        "p7": {
          "subject": "PHE",
          "code": "BS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "SD"
        },
        "p2": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p3": {
          "subject": "ENG Work Book",
          "code": "DS"
        },
        "p4": {
          "subject": "BIO",
          "code": "DC"
        },
        "p5": {
          "subject": "L.SKILL",
          "code": "PRINCIPAL"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "BENG",
          "code": "SD"
        },
        "p2": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p3": {
          "subject": "ENG Course Book",
          "code": "DS"
        },
        "p4": {
          "subject": "P.SC",
          "code": "CR"
        },
        "p5": {
          "subject": "GEO",
          "code": "AS"
        },
        "p6": {
          "subject": "HIST",
          "code": "DS"
        },
        "p7": {
          "subject": "LIB",
          "code": "SS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "BENG Sahitya Prosango",
          "code": "SD"
        },
        "p2": {
          "subject": "BIO",
          "code": "DC"
        },
        "p3": {
          "subject": "ENG Grammar",
          "code": "DS"
        },
        "p4": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p5": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p6": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "BENG Sahitya Prosango",
          "code": "SD"
        },
        "p2": {
          "subject": "HIST",
          "code": "DS"
        },
        "p3": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p4": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "note": "Homeroom teacher Sutapa Das teaches 'SD' (Bengali) here — mapped to ds_beng. The separate code 'DS' (English/History in this same class) is bucketed as ds_other per the spec's flagged ambiguity — these are kept as TWO different teacher IDs to avoid false double-booking. Verify in Alias Manager."
    },
    "VIII": {
      "homeroom": "rajib_nandi",
      "Mon": {
        "p1": {
          "subject": "MATH",
          "code": "RN"
        },
        "p2": {
          "subject": "BENG Sahitya Prosango",
          "code": "B.SAHA"
        },
        "p3": {
          "subject": "LIB",
          "code": "SS"
        },
        "p4": {
          "subject": "HIST",
          "code": "DS"
        },
        "p5": {
          "subject": "ENG",
          "code": "SG"
        },
        "p6": {
          "subject": "COMP",
          "code": "RM"
        },
        "p7": {
          "subject": "PHE",
          "code": "BS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "MATH",
          "code": "RN"
        },
        "p2": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p3": {
          "subject": "BIO",
          "code": "DC"
        },
        "p4": {
          "subject": "ENG",
          "code": "SG"
        },
        "p5": {
          "subject": "HIST",
          "code": "DS"
        },
        "p6": {
          "subject": "GEO",
          "code": "AS"
        },
        "p7": {
          "subject": "GK",
          "code": "SG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "RN"
        },
        "p2": {
          "subject": "BENG Sahitya Prosango",
          "code": "B.SAHA"
        },
        "p3": {
          "subject": "GEO",
          "code": "AS"
        },
        "p4": {
          "subject": "ENG",
          "code": "SG"
        },
        "p5": {
          "subject": "AE",
          "code": "DK"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "MATH",
          "code": "RN"
        },
        "p2": {
          "subject": "BENG",
          "code": "B.SAHA"
        },
        "p3": {
          "subject": "ENG",
          "code": "SG"
        },
        "p4": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "p5": {
          "subject": "BIO",
          "code": "DC"
        },
        "p6": {
          "subject": "L.SKILL",
          "code": "MG"
        },
        "p7": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "MATH",
          "code": "RN"
        },
        "p2": {
          "subject": "BENG Sahitya Prosango",
          "code": "B.SAHA"
        },
        "p3": {
          "subject": "ENG",
          "code": "SG"
        },
        "p4": {
          "subject": "PSC",
          "code": "AB"
        },
        "p5": {
          "subject": "HINDI",
          "code": "DD.H"
        },
        "p6": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "DDMR",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "MATH",
          "code": "RN"
        },
        "p2": {
          "subject": "P.SC",
          "code": "AB"
        },
        "p3": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p4": {
          "subject": "SKILL EDUCATION",
          "code": null,
          "noncoverable": true,
          "covered": true
        }
      },
      "note": "'HIST/DS' here bucketed as ds_other (unresolved), consistent with other classes."
    },
    "IX": {
      "homeroom": "panchanan_jana",
      "Mon": {
        "p1": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "ENG",
          "code": "PJ"
        },
        "p3": {
          "subject": "GEO",
          "code": "AS"
        },
        "p4": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p5": {
          "subject": "HIST",
          "code": "SDS"
        },
        "p6": {
          "subject": "PHY",
          "code": "SI"
        },
        "p7": {
          "subject": "HINDI (3rd Lang)",
          "code": "I.GUPTA"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "ENG",
          "code": "PJ"
        },
        "p3": {
          "subject": "Visual Arts",
          "code": "DK"
        },
        "p4": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p5": {
          "subject": "GEO",
          "code": "AS"
        },
        "p6": {
          "subject": "ECO",
          "code": "R.ROY"
        },
        "p7": {
          "subject": "CHEM",
          "code": "SI"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "CT",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "ENG",
          "code": "PJ"
        },
        "p3": {
          "subject": "BIO",
          "code": "DC"
        },
        "p4": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p5": {
          "subject": "HINDI (3rd Lang)",
          "code": "I.GUPTA"
        },
        "p6": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "span": 2
        },
        "p7": {
          "subject": "CLUB ACTIVITY",
          "code": null,
          "noncoverable": true,
          "covered": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "ENG",
          "code": "PJ"
        },
        "p3": {
          "subject": "IT",
          "code": "RM"
        },
        "p4": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p5": {
          "subject": "BIO",
          "code": "DC"
        },
        "p6": {
          "subject": "PHY",
          "code": "SI"
        },
        "p7": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "ENG",
          "code": "PJ"
        },
        "p3": {
          "subject": "IDA",
          "code": "SDS"
        },
        "p4": {
          "subject": "CHEM",
          "code": "SI"
        },
        "p5": {
          "subject": "IT",
          "code": "RM"
        },
        "p6": {
          "subject": "PHE",
          "code": "BS"
        },
        "p7": {
          "subject": "PERFORMING ARTS",
          "code": null,
          "noncoverable": true
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p2": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p3": {
          "subject": "KAUSHAL BIKASH",
          "code": "DK",
          "span": 2
        },
        "p4": {
          "subject": "KAUSHAL BIKASH",
          "code": "DK",
          "covered": true
        }
      },
      "note": "'Sanghita Ma'am' kept as a separate identity from Sanchita Goswami (SG) despite similar sound — verify these are not the same person."
    },
    "X": {
      "homeroom": "soumya_ghosh",
      "Mon": {
        "p1": {
          "subject": "MATH",
          "code": "S.BISWAS"
        },
        "p2": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "p3": {
          "subject": "ENG",
          "code": "SG"
        },
        "p4": {
          "subject": "BIO",
          "code": "S.B."
        },
        "p5": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p6": {
          "subject": "HIST",
          "code": "SDS"
        },
        "p7": {
          "subject": "ENG",
          "code": "SG"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Tue": {
        "p1": {
          "subject": "MATH",
          "code": "S.BISWAS"
        },
        "p2": {
          "subject": "GEO",
          "code": "AS"
        },
        "p3": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p4": {
          "subject": "BIO",
          "code": "S.B."
        },
        "p5": {
          "subject": "ENG",
          "code": "SG"
        },
        "p6": {
          "subject": "LIB",
          "code": "SS"
        },
        "p7": {
          "subject": "ECO",
          "code": "R.ROY"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Wed": {
        "p1": {
          "subject": "MATH",
          "code": "S.BISWAS"
        },
        "p2": {
          "subject": "GEO",
          "code": "AS"
        },
        "p3": {
          "subject": "ENG",
          "code": "SG"
        },
        "p4": {
          "subject": "CHEM",
          "code": "SI"
        },
        "p5": {
          "subject": "PHY",
          "code": "CR"
        },
        "p6": {
          "subject": "IT",
          "code": "MK"
        },
        "p7": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Thu": {
        "p1": {
          "subject": "PHY",
          "code": "CR"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p4": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p5": {
          "subject": "CHEM",
          "code": "SI"
        },
        "p6": {
          "subject": "BIO",
          "code": "SB"
        },
        "p7": {
          "subject": "ECO",
          "code": "R.ROY"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Fri": {
        "p1": {
          "subject": "CIVICS",
          "code": "SDS"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "BENG",
          "code": "SANGHITA MA'AM"
        },
        "p4": {
          "subject": "IT",
          "code": "MK"
        },
        "p5": {
          "subject": "CHEM",
          "code": "SI"
        },
        "p6": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p7": {
          "subject": "PHE",
          "code": "BS"
        },
        "ctp": {
          "subject": "CTP",
          "code": null,
          "noncoverable": true
        }
      },
      "Sat": {
        "p1": {
          "subject": "HIST",
          "code": "SDS"
        },
        "p2": {
          "subject": "ENG",
          "code": "SG"
        },
        "p3": {
          "subject": "MATH",
          "code": "D.DAS"
        },
        "p4": {
          "subject": "PHY",
          "code": "R.P."
        }
      },
      "note": "Cross-verified against the separate Class-X screenshot grid — matches. 'S.B.' (Biology) kept as alias of 'SB'."
    }
  }
};
const LS_KEY = "spstt_state_v1";
const DAY_FULL = { Mon:"Monday", Tue:"Tuesday", Wed:"Wednesday", Thu:"Thursday", Fri:"Friday", Sat:"Saturday" };

const UPDATED_NAMES = {
  rm: "Rajkumar Mondol",
  as: "Arup Sarkar",
  sb: "Sitesh Basak",
  sds: "Sadhin Sil",
  b_sardar: "Bishwanath Sardar",
  d_das: "Dipa Das",
  debjani_dewanjee: "Debjani Dewanjee",
  aindrila_basu: "Aparna Basak",
  t_paul: "Tania Paul",
  b_saha: "Bishwanath Saha",
  dc: "Dippanita Chakrabarti",
  c_roy: "Chiranjit Roy",
  ds_debojyoti: "Debojyoti Sadhukhan",
  ds_other: "Debojyoti Sadhukhan",
  dk: "Dipmita Karmakar",
  i_gupta: "Isha Gupta",
  ss: "Subhadeep Shina",
  pratima_maam: "Pratima",
  sanghita_maam: "Sanghita",
  ds_beng: "Sutapa Das",
  rp: "Rittik Parui",
  r_roy: "Rimpa Roy",
  principal: "Riya Bannerjee",
  soumya_ghosh: "Soumya Ghosh",
  mousumi_paul: "Mousumi Paul",
  aparabita_mukherjee: "Aparajita Mukherjee",
  paramita: "Paramita",
  s_biswas: "Shreya Biswas"
};

function stripSalutations(str){
  if(!str) return "";
  return String(str)
    .replace(/\b(sir|ma'?am|madam|mr\.?|mrs\.?|ms\.?)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/* ---------------- subject family + wing helpers ---------------- */
function familyOf(subj){
  if(!subj) return "other";
  const s = subj.toUpperCase();
  if(s.includes("MATH")) return "math";
  if(s.startsWith("ENG") || s==="GK" || s.includes("GRAMMAR")||s.includes("COURSE BOOK")||s.includes("WORK BOOK")) return "english";
  if(s.includes("BENG")) return "bengali";
  if(s.includes("EVS") || s.includes("BIO") || s.includes("P.SC") || s.includes("PSC") || s.includes("CHEM") || s.includes("PHY")) return "science";
  if(s.includes("HIST")||s.includes("CIVICS")||s.includes("GEO")||s.includes("IDA")) return "social";
  if(s.includes("COMP")||s.includes("IT")) return "computing";
  if(s.includes("HINDI")) return "hindi";
  if(s.includes("PHE")) return "phe";
  if(s==="CT") return "ct";
  return "other";
}
const WING = {"I":"primary","II":"primary","III":"primary","IV":"primary","V":"primary",
              "VI":"middle","VII":"middle","VIII":"middle","IX":"middle","X":"middle"};
function wingOfClass(classKey){
  const base = classKey.split("-")[0];
  return WING[base] || "middle";
}

function isOddWeek(){
  // Returns true if the current week of the month is odd (1, 3, 5)
  const d = new Date();
  const dom = d.getDate(); // day of month (1-31)
  const weekNum = Math.ceil(dom / 7); // 1, 2, 3, 4, or 5
  return weekNum % 2 === 1;
}

/* ---------------- State (spstt_state_v1 with silent migration) ---------------- */
let STATE = null;
let UI = {
  activeTab: "timetable",   // 'timetable' | 'edit' | 'absent' | 'teachers'
  editMode: false,
  absentSearch: "",
  absenceMode: "full",      // 'full' | 'partial'
  partialFrom: "p1",
  partialTo: "p3",
  selectedTeacher: "soudio_indra"
};

function freshState(){
  return {
    school: Object.assign({}, RAW.school),
    theme: "palette1",
    aliases: Object.assign({}, RAW.aliases),
    teachers: JSON.parse(JSON.stringify(RAW.teachers)),
    routines: JSON.parse(JSON.stringify(RAW.routines)),
    currentDay: "Mon",
    selectedClass: "X",
    protectCT: true,
    absences: {},
    overrides: {},
    auditLog: []
  };
}

function migrateTeacherIdentities(){
  // Apply updated names & strip all salutations even on existing localStorage/cloud states
  STATE.aliases = Object.assign({}, STATE.aliases || {}, {
    AB: "aindrila_basu",
    "A.B.": "aindrila_basu",
    "R.ROY": "r_roy",
    "R ROY": "r_roy",
    PRINCIPAL: "principal",
    "R.P.": "rp",
    AP: "aparabita_mukherjee",
    DS: "ds_debojyoti",
    SD: "ds_beng",
    DD: "debjani_dewanjee",
    "DD.H": "debjani_dewanjee",
    "D.DEWANJEE": "debjani_dewanjee",
    "D.DAS": "d_das"
  });
  Object.keys(RAW.aliases).forEach(k=>{
    if(!STATE.aliases[k]) STATE.aliases[k] = RAW.aliases[k];
  });
  if(STATE.aliases["DS"] === "ds_other") STATE.aliases["DS"] = "ds_debojyoti";

  Object.keys(RAW.teachers).forEach(tid=>{
    if(!STATE.teachers[tid]) STATE.teachers[tid] = Object.assign({}, RAW.teachers[tid]);
  });

  Object.keys(STATE.teachers).forEach(tid=>{
    if(UPDATED_NAMES[tid]){
      STATE.teachers[tid].name = UPDATED_NAMES[tid];
    } else {
      STATE.teachers[tid].name = stripSalutations(STATE.teachers[tid].name || tid);
    }
    if(STATE.teachers[tid].flag) delete STATE.teachers[tid].flag;
  });

  // Disambiguate any saved bare "DD" (or mistakenly merged d_das Hindi) slots by subject
  if(STATE.routines && typeof STATE.routines === "object"){
    Object.keys(STATE.routines).forEach(cls=>{
      const daysObj = STATE.routines[cls];
      if(!daysObj || typeof daysObj !== "object") return;
      Object.keys(daysObj).forEach(dayKey=>{
        const slots = daysObj[dayKey];
        if(!slots || typeof slots !== "object") return;
        Object.keys(slots).forEach(pKey=>{
          const cell = slots[pKey];
          if(!cell || typeof cell !== "object") return;
          const codeU = String(cell.code || "").trim().toUpperCase();
          const subjU = String(cell.subject || "").trim().toUpperCase();
          const isDDLike = codeU === "DD" || codeU === "DD.H" || codeU === "D.DEWANJEE" || codeU === "D.DAS" ||
            cell.teacherId === "d_das" || cell.teacherId === "debjani_dewanjee";
          if(isDDLike){
            if(subjU.includes("HINDI")){
              cell.code = "DD.H";
              if(cell.teacherId === "d_das" || !cell.teacherId) cell.teacherId = "debjani_dewanjee";
            } else if(subjU.includes("MATH") && codeU === "DD"){
              cell.code = "D.DAS";
              if(cell.teacherId === "debjani_dewanjee" || !cell.teacherId) cell.teacherId = "d_das";
            }
          }
        });
      });
    });
  }

  // Redirect any legacy ds_other absences/overrides cleanly to ds_debojyoti
  RAW.days.forEach(d=>{
    if(Array.isArray(STATE.absences[d])){
      STATE.absences[d].forEach(a=>{ if(a.teacherId === "ds_other") a.teacherId = "ds_debojyoti"; });
      // Deduplicate same teacherId on same day
      const seen = new Set();
      STATE.absences[d] = STATE.absences[d].filter(a=>{
        if(seen.has(a.teacherId)) return false;
        seen.add(a.teacherId); return true;
      });
    }
    if(STATE.overrides[d]){
      Object.keys(STATE.overrides[d]).forEach(k=>{
        const ov = STATE.overrides[d][k];
        if(!ov || typeof ov !== "object") return;
        if(ov.teacherId === "ds_other") ov.teacherId = "ds_debojyoti";
        const ovSubj = String(ov.subject || "").trim().toUpperCase();
        if(ovSubj.includes("HINDI") && ov.teacherId === "d_das"){
          ov.teacherId = "debjani_dewanjee";
        } else if(ovSubj.includes("MATH") && ov.teacherId === "debjani_dewanjee"){
          ov.teacherId = "d_das";
        }
      });
    }
  });
  ["ds_other","dippanita_chakrabarty","subhadeep_shina","aparna_basak","rimpa_roy","riya_banerjee","rittik_parui","rroy"].forEach(oldId=>{ if(STATE.teachers[oldId]) delete STATE.teachers[oldId]; });
}

// One-time schedule correction: replace Wednesday / Friday / Saturday rows with the
// verified source-PDF schedule (CLUB ACTIVITY, DDMR/DDRM, SKILL EDUCATION, KAUSHAL BIKASH,
// HAPPY HOURS/WE merged placements, etc.) even on existing cloud-synced devices.
function migrateWeekendScheduleFix(){
  if(STATE.scheduleFixWkndV1) return false;
  let changed = false;
  if(!STATE.routines || typeof STATE.routines !== "object"){
    STATE.routines = JSON.parse(JSON.stringify(RAW.routines));
    changed = true;
  }
  const fixDays = ["Wed", "Fri", "Sat"];
  Object.keys(RAW.routines).forEach(ck=>{
    const rawR = RAW.routines[ck] || {};
    if(!STATE.routines[ck] || typeof STATE.routines[ck] !== "object"){
      STATE.routines[ck] = {};
      changed = true;
    }
    fixDays.forEach(d=>{
      const fixed = rawR[d];
      if(!fixed) return;
      if(JSON.stringify(STATE.routines[ck][d] || null) !== JSON.stringify(fixed)){
        STATE.routines[ck][d] = JSON.parse(JSON.stringify(fixed));
        changed = true;
      }
    });
  });
  STATE.scheduleFixWkndV1 = true;
  return changed;
}

let _lastLiveDayKey = null;
let _userManuallyPickedDay = false;
let _liveTicker = null;

function getLiveInfo(){
  if(window.SPSLiveTime && typeof window.SPSLiveTime.getInfo === "function"){
    return window.SPSLiveTime.getInfo();
  }
  const d = new Date();
  const names = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const ds = names[d.getDay()];
  return {
    dayShort: ds,
    dayKey: ds === "Sun" ? "Mon" : ds,
    isSunday: ds === "Sun",
    dateLabel: ds,
    hhmm: "00:00",
    minutesOfDay: d.getHours() * 60 + d.getMinutes(),
    source: "offline",
    verified: false
  };
}
function timeToMinutes(hhmm){
  if(!hhmm) return -1;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function currentActivePeriodId(day){
  const info = getLiveInfo();
  if(info.isSunday || info.dayKey !== day) return null;
  const mins = info.minutesOfDay;
  for(const p of periodsFor(day)){
    const s = timeToMinutes(p.start), e = timeToMinutes(p.end);
    if(mins >= s && mins < e) return p.id;
  }
  return null;
}
function buildLiveBadge(){
  const info = getLiveInfo();
  const dot = info.verified ? "● Live IST" : "○ Syncing IST…";
  return el("span", {
    class: "live-ist-pill " + (info.verified ? "verified" : "offline"),
    title: info.verified ? `Time verified via ${info.source} (Asia/Kolkata)` : "Verifying live IST time from the internet…",
    text: `${dot} • ${info.dateLabel}`
  });
}

function loadState(){
  // Online-only mode: do not load stale offline state from localStorage.
  // Clear legacy offline state key and hydrate directly from Firebase Cloud Sync.
  try{ localStorage.removeItem(LS_KEY); }catch(e){}
  STATE = freshState();
  const live = getLiveInfo();
  STATE.currentDay = live.dayKey;
  _lastLiveDayKey = live.dayKey;
  migrateTeacherIdentities();
  migrateWeekendScheduleFix();
}

/* ---------------- Admin Password Lock (SHA-256 + sessionStorage) ----------------
   Timetable & Teachers remain 100% public and read-only.
   All Edit / Absent / Cover / Reset actions require the admin password.
   Stored as a SHA-256 hash (no plaintext password in code or UI).
   Uses crypto.subtle on HTTPS/localhost and pure-JS SHA-256 fallback on file://. */
const ADMIN_PASSWORD_HASH = "278e03449b11c11b7c4344579f61b68696530facda5352c5fab1a1e5b4380e89";
const AUTH_SESSION_KEY = "sps_admin_unlocked_v1";
let _pendingAdminAction = null;

function sha256PureJs(input){
  // UTF-8 encode to byte array
  const bytes = [];
  for(let i = 0; i < input.length; i++){
    let code = input.charCodeAt(i);
    if(code < 0x80) bytes.push(code);
    else if(code < 0x800){ bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f)); }
    else if(code >= 0xd800 && code <= 0xdbff){
      i++;
      const low = input.charCodeAt(i);
      code = 0x10000 + (((code & 0x3ff) << 10) | (low & 0x3ff));
      bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    } else {
      bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
  }
  const rrot = (v, n) => (v >>> n) | (v << (32 - n));
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  let h0=0x6a09e667, h1=0xbb67ae85, h2=0x3c6ef372, h3=0xa54ff53a, h4=0x510e527f, h5=0x9b05688c, h6=0x1f83d9ab, h7=0x5be0cd19;
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while((bytes.length % 64) !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000);
  const lo = bitLen >>> 0;
  bytes.push((hi>>>24)&255,(hi>>>16)&255,(hi>>>8)&255,hi&255,(lo>>>24)&255,(lo>>>16)&255,(lo>>>8)&255,lo&255);
  const w = new Array(64);
  for(let i = 0; i < bytes.length; i += 64){
    for(let j = 0; j < 16; j++){
      const o = i + j * 4;
      w[j] = ((bytes[o]<<24) | (bytes[o+1]<<16) | (bytes[o+2]<<8) | bytes[o+3]) >>> 0;
    }
    for(let j = 16; j < 64; j++){
      const s0 = rrot(w[j-15],7) ^ rrot(w[j-15],18) ^ (w[j-15]>>>3);
      const s1 = rrot(w[j-2],17) ^ rrot(w[j-2],19) ^ (w[j-2]>>>10);
      w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(let j = 0; j < 64; j++){
      const S1 = rrot(e,6) ^ rrot(e,11) ^ rrot(e,25);
      const ch = (e & f) ^ ((~e) & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
      const S0 = rrot(a,2) ^ rrot(a,13) ^ rrot(a,22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0;
    h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x=>x.toString(16).padStart(8,"0")).join("");
}

async function sha256Hex(str){
  try{
    if(window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined"){
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("");
    }
  }catch(e){}
  return sha256PureJs(str);
}

function isAdminUnlocked(){
  if(!ADMIN_PASSWORD_HASH) return true;
  try{ return sessionStorage.getItem(AUTH_SESSION_KEY) === "1"; }
  catch(e){ return false; }
}
function setAdminUnlocked(unlocked){
  try{
    if(unlocked) sessionStorage.setItem(AUTH_SESSION_KEY, "1");
    else sessionStorage.removeItem(AUTH_SESSION_KEY);
  }catch(e){}
}
function updateLockUI(){
  const unlocked = isAdminUnlocked();
  const btn = $("#lockBtn");
  if(btn){
    btn.classList.toggle("unlocked", unlocked);
    btn.classList.toggle("locked", !unlocked);
    btn.setAttribute("aria-pressed", String(unlocked));
    btn.title = unlocked ? "Click to lock admin controls" : "Unlock admin controls";
    const lbl = $("#lockBtnLabel");
    if(lbl) lbl.textContent = unlocked ? "Admin • Lock" : "Unlock";
    const ic = $("#lockIconClosed"), io = $("#lockIconOpen");
    if(ic) ic.classList.toggle("hidden", unlocked);
    if(io) io.classList.toggle("hidden", !unlocked);
  }
  // Clean 2-tab pill when locked (Timetable & Teachers ONLY); reveal Edit Grid & Absent Desk when unlocked
  const editTab = $("#dockEditBtn"), absentTab = $("#dockAbsentBtn");
  if(editTab) editTab.classList.toggle("hidden", !unlocked);
  if(absentTab) absentTab.classList.toggle("hidden", !unlocked);
}
function closeAuthModal(){
  _pendingAdminAction = null;
  const m = $("#authModal");
  if(m) m.classList.add("hidden");
  const err = $("#authError");
  if(err) err.classList.add("hidden");
  const card = $("#authForm");
  if(card) card.classList.remove("shake");
}
function requireAdmin(onSuccess, reason){
  if(isAdminUnlocked()){
    if(typeof onSuccess === "function") onSuccess();
    return true;
  }
  _pendingAdminAction = typeof onSuccess === "function" ? onSuccess : null;
  const m = $("#authModal"), inp = $("#authInput"), err = $("#authError"), sub = $("#authSub"), card = $("#authForm");
  if(sub) sub.textContent = reason ? `Enter password to access ${reason}.` : "Enter password to unlock editing & substitution controls.";
  if(err) err.classList.add("hidden");
  if(card) card.classList.remove("shake");
  if(inp) inp.value = "";
  if(m) m.classList.remove("hidden");
  setTimeout(()=>{ if(inp) inp.focus(); }, 20);
  return false;
}
function lockAdmin(){
  setAdminUnlocked(false);
  UI.editMode = false;
  if(UI.activeTab === "edit" || UI.activeTab === "absent") UI.activeTab = "timetable";
  closePopover();
  closeAuthModal();
  renderAll();
  showToast("Locked — Timetable & Teachers remain view-only");
}

let _applyingRemote = false;
let _bootSyncReady = false;
let _lastSavedSig = "";
let _preBootDirty = false;
function saveState(){
  // Online-only mode: push changes directly to Firebase Cloud Sync (no offline localStorage cache).
  // Compare against the last saved state so re-renders (view switches, clock ticks) do not push.
  if(_applyingRemote){
    _lastSavedSig = JSON.stringify(STATE);
    return;
  }
  const sig = JSON.stringify(STATE);
  if(sig === _lastSavedSig) return;
  // Wait for the initial cloud pull before pushing so fresh tabs never overwrite live data.
  if(!_bootSyncReady){ _preBootDirty = true; return; }
  _lastSavedSig = sig;
  if(window.SPSSync && typeof window.SPSSync.pushState === "function"){
    window.SPSSync.pushState(STATE);
  }
}

/* ---------------- Alias & Teacher Helpers ---------------- */
function resolveCode(code){
  if(!code) return null;
  const key = code.trim().toUpperCase();
  if(STATE.aliases[key]) return STATE.aliases[key];
  if(STATE.teachers[key.toLowerCase()]) return key.toLowerCase();
  const id = "unk_" + key.toLowerCase().replace(/[^a-z0-9]+/g,"_");
  if(!STATE.teachers[id]) STATE.teachers[id] = { name: stripSalutations(code) };
  STATE.aliases[key] = id;
  return id;
}
function teacherName(id){
  if(!id) return "";
  const t = STATE.teachers[id];
  return stripSalutations(t ? t.name : id);
}
function teacherShortName(id){
  const full = teacherName(id);
  const parts = full.split(/\s+/);
  if(parts.length >= 2 && full.length > 9) return parts[0] + " " + parts[parts.length - 1][0] + ".";
  return full;
}
function teacherCodeFor(id){
  // Prefer existing short alias for clean routine persistence
  for(const code of Object.keys(STATE.aliases)){
    if(STATE.aliases[code] === id) return code;
  }
  return id.toUpperCase();
}
function sortedTeacherIds(){
  return Object.keys(STATE.teachers).sort((a,b)=> teacherName(a).localeCompare(teacherName(b)));
}

/* ---------------- Period Helpers ---------------- */
function periodsFor(day){ return day==="Sat" ? RAW.saturdayPeriods : RAW.weekdayPeriods; }
function periodShort(day, pid){
  const map = { assembly:"Assembly", zero:"Zero Period", p1:"1", p2:"2", p3:"3", p4:"4", p5:"5", p6:"6", p7:"7", recess:"RECESS", ctp:"CTP" };
  return map[pid] || pid.toUpperCase();
}
function to12(hhmm){
  if(!hhmm) return "";
  const [hs, ms] = hhmm.split(":");
  let h = parseInt(hs, 10);
  if(isNaN(h)) return hhmm;
  if(h === 0) h = 12;
  else if(h > 12) h -= 12;
  return h + ":" + ms;
}
function timeRange(p){ return to12(p.start) + "–" + to12(p.end); }

function classList(){ return RAW.classMeta.map(m=>m[0]); }
function classLabel(key){
  const m = RAW.classMeta.find(x=>x[0]===key);
  if(!m) return key;
  if(m[0].includes("-")){
    const [cls, sec] = m[0].split("-");
    return `Class ${cls} ${sec}`;
  }
  return m[1];
}

function resolveCell(classKey, day, pid){
  const r = STATE.routines[classKey];
  if(!r || !r[day]) return null;
  const cell = r[day][pid];
  if(!cell || cell.blank) return null;
  const span = cell.span > 1 ? cell.span : 1;
  const covered = !!cell.covered;
  if(cell.noncoverable) return { subject: cell.subject, teacherId: null, noncoverable: true, span, covered };
  const teacherId = cell.teacherId || resolveCode(cell.code);
  return { subject: cell.subject, teacherId, code: cell.code, span, covered };
}

/* ---------------- Primary Subject & Suggestions ---------------- */
let PRIMARY_SUBJ = {};
let ALL_SUBJECTS = [];
function rebuildCaches(){
  PRIMARY_SUBJ = {};
  const subjSet = new Set(["MATH","ENG","BENG","EVS","HIST","GEO","CIVICS","PHY","CHEM","BIO","IT","COMP","HINDI","ECO","PHE","GK","LIB","AE","WE","READING","L.SKILL","CT"]);
  const counts = {};
  classList().forEach(ck=>{
    RAW.days.forEach(d=>{
      periodsFor(d).forEach(p=>{
        const cell = resolveCell(ck, d, p.id);
        if(!cell || cell.noncoverable || !cell.subject) return;
        subjSet.add(cell.subject.trim());
        if(!cell.teacherId || cell.subject === "CT") return;
        if(!counts[cell.teacherId]) counts[cell.teacherId] = {};
        const s = cell.subject.trim();
        counts[cell.teacherId][s] = (counts[cell.teacherId][s] || 0) + 1;
      });
    });
  });
  Object.keys(counts).forEach(tid=>{
    let best = "Staff", bestN = -1;
    Object.keys(counts[tid]).forEach(s=>{ if(counts[tid][s] > bestN){ best = s; bestN = counts[tid][s]; } });
    PRIMARY_SUBJ[tid] = best;
  });
  ALL_SUBJECTS = Array.from(subjSet).sort();
  const dl = document.getElementById("subjectSuggestions");
  if(dl){
    dl.innerHTML = "";
    ALL_SUBJECTS.forEach(s=>{ const o = document.createElement("option"); o.value = s; dl.appendChild(o); });
  }
}
function primarySubjectOf(tid){ return PRIMARY_SUBJ[tid] || "Staff"; }

/* ---------------- Absences & Covers ---------------- */
function absenceListFor(day){ return STATE.absences[day] || []; }
function getAbsenceEntry(day, tid){ return absenceListFor(day).find(a=>a.teacherId===tid) || null; }
function absentTeacherIds(day){
  const s = new Set();
  absenceListFor(day).forEach(a=>s.add(a.teacherId));
  return s;
}
function isTeacherAbsentAtPeriod(day, tid, pid){
  const order = periodsFor(day).map(p=>p.id);
  const idx = order.indexOf(pid);
  for(const a of absenceListFor(day)){
    if(a.teacherId !== tid) continue;
    if(a.mode === "full") return true;
    if(a.mode === "partial"){
      const fi = order.indexOf(a.from), ti = order.indexOf(a.to);
      if(fi === -1 || ti === -1) return true;
      if(idx >= Math.min(fi,ti) && idx <= Math.max(fi,ti)) return true;
    }
  }
  return false;
}

function regularBookingsAt(day, pid){
  const out = [];
  classList().forEach(ck=>{
    const cell = resolveCell(ck, day, pid);
    if(cell && !cell.noncoverable && cell.teacherId){
      out.push({ classKey: ck, teacherId: cell.teacherId, subject: cell.subject });
    }
  });
  return out;
}
function teacherBusyInRegular(day, pid, tid){
  return regularBookingsAt(day, pid).some(b=>b.teacherId===tid);
}

function ovKey(ck, pid){ return ck + "|" + pid; }
function overridesFor(day){ if(!STATE.overrides[day]) STATE.overrides[day] = {}; return STATE.overrides[day]; }
function getCover(day, ck, pid){ return overridesFor(day)[ovKey(ck, pid)] || null; }
function setCover(day, ck, pid, tid, kind, pinned){
  overridesFor(day)[ovKey(ck, pid)] = { teacherId: tid, kind: kind || "manual", pinned: !!pinned };
}
function clearCover(day, ck, pid){ delete overridesFor(day)[ovKey(ck, pid)]; }
function teacherCoveringElsewhere(day, pid, tid, exceptCk){
  const ov = overridesFor(day);
  for(const k in ov){
    const [ck, p] = k.split("|");
    if(p === pid && ck !== exceptCk && ov[k].teacherId === tid) return ck;
  }
  return null;
}

function rollbackAbsentCovers(day){
  const ov = overridesFor(day);
  let released = 0;
  Object.keys(ov).forEach(k=>{
    const e = ov[k];
    if(e.pinned) return;
    const [ck, pid] = k.split("|");
    const cell = resolveCell(ck, day, pid);
    if(isTeacherAbsentAtPeriod(day, e.teacherId, pid)){ delete ov[k]; released++; }
    else if(!cell || cell.noncoverable || !cell.teacherId || !isTeacherAbsentAtPeriod(day, cell.teacherId, pid)){ delete ov[k]; released++; }
  });
  return released;
}

function affectedSlots(day){
  const out = [];
  if(absentTeacherIds(day).size === 0) return out;
  classList().forEach(ck=>{
    periodsFor(day).forEach(p=>{
      if(!p.coverable) return;
      const cell = resolveCell(ck, day, p.id);
      if(!cell || cell.noncoverable || !cell.teacherId) return;
      if(STATE.protectCT && cell.subject === "CT") return;
      if(!isTeacherAbsentAtPeriod(day, cell.teacherId, p.id)) return;
      out.push({ classKey: ck, pid: p.id, subject: cell.subject, teacherId: cell.teacherId });
    });
  });
  return out;
}

function allAffectedWeekCount(){
  let absTeachers = 0, covered = 0, uncovered = 0;
  const uniq = new Set();
  RAW.days.forEach(d=>{
    absentTeacherIds(d).forEach(id=>uniq.add(id));
    affectedSlots(d).forEach(s=>{
      if(getCover(d, s.classKey, s.pid)) covered++;
      else uncovered++;
    });
  });
  absTeachers = uniq.size;
  return { absTeachers, covered, uncovered };
}

function loadCountToday(day, tid){
  const ov = overridesFor(day);
  let c = 0; for(const k in ov) if(ov[k].teacherId === tid) c++;
  return c;
}
function loadCountWeek(tid){
  let c = 0;
  RAW.days.forEach(d=>{ const ov = STATE.overrides[d] || {}; for(const k in ov) if(ov[k].teacherId === tid) c++; });
  return c;
}
function teachesInWing(tid, wing){
  for(const ck of classList()){
    if(wingOfClass(ck) !== wing) continue;
    for(const d of RAW.days){
      for(const p of periodsFor(d)){
        const c = resolveCell(ck, d, p.id);
        if(c && c.teacherId === tid) return true;
      }
    }
  }
  return false;
}
function freePeriodsOn(day, tid){
  const list = [];
  const abs = absentTeacherIds(day);
  periodsFor(day).forEach(p=>{
    if(!p.coverable) return;
    if(abs.has(tid) && isTeacherAbsentAtPeriod(day, tid, p.id)) return;
    if(teacherBusyInRegular(day, p.id, tid)) return;
    if(teacherCoveringElsewhere(day, p.id, tid, "__none__")) return;
    list.push(periodShort(day, p.id));
  });
  return list;
}

function candidateStatus(day, pid, classKey, tid, absSet){
  if(absSet.has(tid) && isTeacherAbsentAtPeriod(day, tid, pid)) return "absent";
  if(teacherBusyInRegular(day, pid, tid)){
    const b = regularBookingsAt(day, pid).find(x=>x.teacherId===tid);
    return "busy:" + classLabel(b.classKey);
  }
  const cov = teacherCoveringElsewhere(day, pid, tid, classKey);
  if(cov) return "covering:" + classLabel(cov);
  return "free";
}

function rankedCandidates(day, pid, classKey, subject){
  const absSet = absentTeacherIds(day);
  const fam = familyOf(subject);
  const wing = wingOfClass(classKey);
  return sortedTeacherIds().map(id=>{
    const status = candidateStatus(day, pid, classKey, id, absSet);
    const sameFam = fam !== "other" && familyOf(primarySubjectOf(id)) === fam;
    const sameWing = teachesInWing(id, wing);
    const loadToday = loadCountToday(day, id);
    const score = (status === "free" ? 0 : (status === "absent" ? 3000 : 1000))
                + (sameFam ? 0 : 5)
                + (sameWing ? 0 : 3)
                + loadToday * 2
                + loadCountWeek(id) * 0.5;
    return { id, name: teacherName(id), subj: primarySubjectOf(id), status, loadToday, score };
  }).sort((a,b)=> a.score - b.score || a.name.localeCompare(b.name));
}

function autoAssign(day){
  const slots = affectedSlots(day);
  let assigned = 0, already = 0;
  slots.forEach(s=>{
    if(getCover(day, s.classKey, s.pid)){ already++; return; }
    const pick = rankedCandidates(day, s.pid, s.classKey, s.subject).find(c=>c.status === "free");
    if(pick){
      setCover(day, s.classKey, s.pid, pick.id, "auto", false);
      assigned++;
    }
  });
  return { total: slots.length, assigned, already };
}

/* ====================================================================
   DOM HELPERS
   ==================================================================== */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
function el(tag, attrs, children){
  const e = document.createElement(tag);
  if(attrs) Object.keys(attrs).forEach(k=>{
    if(k === "class") e.className = attrs[k];
    else if(k === "text") e.textContent = attrs[k];
    else if(k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
    else if(attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
  });
  (children || []).forEach(c=>{
    if(c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  });
  return e;
}
function pencilSvg(){
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const p = document.createElementNS(ns, "path");
  p.setAttribute("d", "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z");
  svg.appendChild(p);
  return svg;
}

let toastTimer = null;
function showToast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.classList.remove("show"), 2500);
}

/* ====================================================================
   RENDERING
   ==================================================================== */
function applyPalette(){
  document.documentElement.setAttribute("data-theme", STATE.theme);
  const metaTheme = document.getElementById("metaThemeColor");
  if(metaTheme) metaTheme.setAttribute("content", STATE.theme === "palette2" ? "#EAF0FE" : "#9DBDB8");
  $$("#paletteToggle .palette-opt").forEach(b=>{
    const act = b.dataset.palette === STATE.theme;
    b.classList.toggle("active", act);
    b.setAttribute("aria-pressed", String(act));
  });
}

/* ---------------- Edge-to-Edge Fullscreen Helpers ---------------- */
function isFullscreenActive(){
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}
function syncFullscreenBtn(){
  const btn = document.getElementById("fullscreenBtn");
  if(!btn) return;
  const active = isFullscreenActive();
  btn.setAttribute("aria-pressed", String(active));
  document.getElementById("fsIconExpand").classList.toggle("hidden", active);
  document.getElementById("fsIconCompress").classList.toggle("hidden", !active);
  document.getElementById("fsBtnLabel").textContent = active ? "Exit Full" : "Fullscreen";
}
function toggleFullscreen(){
  const docEl = document.documentElement;
  if(!isFullscreenActive()){
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if(req){
      try {
        const res = req.call(docEl);
        if(res && typeof res.catch === "function"){
          res.catch(() => showToast("Press F11 for fullscreen in this browser"));
        }
      } catch(e){
        showToast("Press F11 for fullscreen in this browser");
      }
    } else {
      showToast("Press F11 for fullscreen in this browser");
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if(exit) exit.call(document);
  }
}

function renderHeader(){
  const sn = $("#schoolName"), sc = $("#schoolCBSE"), ss = $("#schoolSession");
  if(document.activeElement !== sn) sn.value = STATE.school.name;
  if(document.activeElement !== sc) sc.value = STATE.school.cbse;
  if(document.activeElement !== ss) ss.value = STATE.school.session;

  const cs = $("#classSelect");
  if(!cs.options.length){
    classList().forEach(ck=> cs.appendChild(el("option", { value: ck, text: classLabel(ck) })));
  }
  cs.value = STATE.selectedClass;

  const eb = $("#editModeBtn");
  eb.classList.toggle("on", UI.editMode);
  eb.setAttribute("aria-checked", String(UI.editMode));

  $$("#dockNav .dock-btn").forEach(b=>{
    b.classList.toggle("active", b.dataset.tab === UI.activeTab);
  });
  const totals = allAffectedWeekCount();
  const cntBadge = $("#dockAbsentCount");
  if(totals.absTeachers > 0){
    cntBadge.textContent = totals.absTeachers;
    cntBadge.classList.remove("hidden");
  } else {
    cntBadge.classList.add("hidden");
  }
  updateLockUI();
}

function renderAll(){
  applyPalette();
  renderHeader();

  const showGrid = UI.activeTab === "timetable" || UI.activeTab === "edit";
  $("#pane-grid").classList.toggle("hidden", !showGrid);
  $("#pane-absent").classList.toggle("hidden", UI.activeTab !== "absent");
  $("#pane-teachers").classList.toggle("hidden", UI.activeTab !== "teachers");

  if(showGrid) renderDaysPeriodsGrid();
  if(UI.activeTab === "absent") renderAbsentDesk();
  if(UI.activeTab === "teachers") renderTeachersView();
  saveState();
}

/* ---------------- Horizontal DAYS × PERIODS Register ---------------- */
function renderDaysPeriodsGrid(){
  const ck = STATE.selectedClass;
  const grid = $("#registerGrid");
  grid.innerHTML = "";

  // Left meta / edit mode hint + live IST pill
  const live = getLiveInfo();
  const activePeriodId = currentActivePeriodId(live.dayKey);
  const leftMeta = $("#gridLeftMeta");
  leftMeta.innerHTML = "";
  const leftWrap = el("div", { class: "grid-meta-left" });
  if(UI.editMode){
    leftWrap.appendChild(el("span", { class: "edit-hint-banner", text: `Edit Mode ON — Click any period cell in ${classLabel(ck)} to edit` }));
  } else {
    leftWrap.appendChild(el("span", { text: `${classLabel(ck)} • Weekly Register (Mon–Sat)` }));
  }
  leftWrap.appendChild(buildLiveBadge());
  if(live.isSunday){
    leftWrap.appendChild(el("span", { class: "sunday-pill", text: "Sunday (School Closed) • Showing Mon" }));
  }
  leftMeta.appendChild(leftWrap);

  // Live summary strip for current selected day
  const day = STATE.currentDay;
  const strip = $("#gridSummaryStrip");
  strip.innerHTML = "";
  const wk = allAffectedWeekCount();
  strip.appendChild(el("span", { text: `${wk.absTeachers} Absent` }));
  strip.appendChild(el("span", { text: "•" }));
  strip.appendChild(el("span", { text: `${wk.covered} Covered` }));
  strip.appendChild(el("span", { text: "•" }));
  if(wk.uncovered === 0){
    strip.appendChild(el("span", { class: "badge-ok", text: "✓ All Supervised" }));
  } else {
    strip.appendChild(el("span", { class: "badge-alert", text: `${wk.uncovered} Uncovered` }));
  }

  // Header row: DAYS | Assembly | Zero Period | 1..3 | RECESS | 4..7 | CTP
  const cols = [
    { id: "assembly", label: "Assembly", time: "8:40–8:50", pm: false },
    { id: "zero", label: "Zero Period", time: "8:50–9:00", pm: false },
    { id: "p1", label: "1", time: "9:00", pm: false },
    { id: "p2", label: "2", time: "9:40", pm: false },
    { id: "p3", label: "3", time: "10:20", pm: false },
    { id: "p4", label: "4", time: "11:30", pm: true },
    { id: "p5", label: "5", time: "12:10", pm: true },
    { id: "p6", label: "6", time: "12:50", pm: true },
    { id: "p7", label: "7", time: "1:30", pm: true },
    { id: "ctp", label: "CTP", time: "2:10", pm: true }
  ];

  grid.appendChild(el("div", { class: "rg-head", style: "grid-column:1;grid-row:1;" }, [
    el("span", { class: "rg-head-label", text: "DAYS" })
  ]));

  cols.forEach((c, idx)=>{
    const colPos = idx < 5 ? idx + 2 : idx + 3; // column 7 reserved for BREAK / RECESS
    grid.appendChild(el("div", { class: "rg-head" + (c.pm ? " pm" : ""), style: `grid-column:${colPos};grid-row:1;` }, [
      el("span", { class: "rg-head-label", text: c.label }),
      el("span", { class: "rg-head-time", text: c.time })
    ]));
  });

  // Vertical frosted BREAK / RECESS divider (Mon–Fri ONLY; no recess on Saturday)
  // If a class has a merged Saturday activity spanning periods 3–4 (SKILL EDUCATION / KAUSHAL BIKASH),
  // the merged cell also covers the recess column on that row, so the "NO RECESS" divider is omitted.
  const satP3Cell = resolveCell(ck, "Sat", "p3");
  const satSpanCrossesRecess = !!(satP3Cell && satP3Cell.span > 1);
  grid.appendChild(el("div", { class: "rg-break", title: "Recess Break: 11:00–11:30 AM (Mon–Fri only)" }, [
    el("span", { class: "rg-break-text", text: "RECESS" }),
    el("span", { class: "rg-break-time", text: "11:00–11:30" })
  ]));
  if(!satSpanCrossesRecess){
    grid.appendChild(el("div", {
      class: "rg-break-sat",
      style: "grid-column:7;grid-row:7;",
      title: "No Recess on Saturday (Short Day)"
    }, [el("span", { class: "rg-break-sat-txt", text: "NO RECESS" })]));
  }

  // Rows: MONDAY..SATURDAY
  RAW.days.forEach((d, rIdx)=>{
    const rowPos = rIdx + 2;
    const isSat = d === "Sat";
    const isTodayRow = !live.isSunday && d === live.dayKey;
    const satPeriods = isSat ? RAW.saturdayPeriods : null;
    // Classes III-V (primary wing) have Saturday only on odd weeks of the month
    const isClass3to5 = wingOfClass(ck) === "primary" && ["III","IV","V"].includes(ck.split("-")[0]);
    const isOdd = isOddWeek();
    const satEvenWeek = isClass3to5 && !isOdd; // true when should show blank for III-V on even weeks
    const colPosition = idx => idx < 5 ? idx + 2 : idx + 3;
    let spanSkip = 0;
    grid.appendChild(el("div", { class: "rg-day" + (isSat ? " is-sat" : "") + (isTodayRow ? " is-today" : "") + (satEvenWeek && isSat ? " sat-even-week" : ""), style: `grid-column:1;grid-row:${rowPos};` }, [
      el("span", { text: DAY_FULL[d].toUpperCase() }),
      isTodayRow ? el("span", { class: "today-chip", text: "TODAY" }) : null
    ]));

    cols.forEach((c, cIdx)=>{
      // Covered by a merged cell from an earlier period
      if(spanSkip > 0){ spanSkip--; return; }
      const colPos = colPosition(cIdx);
      let posStyle = `grid-column:${colPos};grid-row:${rowPos};`;
      const isNowCell = isTodayRow && activePeriodId === c.id;
      const nowCls = isNowCell ? " is-current-period" : "";
      const nowBadge = isNowCell ? el("span", { class: "now-chip", text: "NOW" }) : null;

      // Assembly cell
      if(c.id === "assembly"){
        const asmTime = isSat ? "10:45–10:55" : "8:40–8:50";
        grid.appendChild(el("div", { class: "rg-cell muted" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("span", { class: "c-time-tag" + (isSat ? " sat-badge" : ""), text: asmTime })
        ]));
        return;
      }

      // Zero period cell (before 1st period): Meditation Everyone
      if(c.id === "zero"){
        const zeroTime = isSat ? "10:55–11:00" : null;
        grid.appendChild(el("div", { class: "rg-cell muted" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("div", { class: "c-subj", style: "font-size:10.5px;", text: "Meditation" }),
          el("div", { class: "c-teacher", style: "font-size:9.8px;", text: "Everyone" }),
          zeroTime ? el("span", { class: "c-time-tag sat-badge", text: zeroTime }) : null
        ]));
        return;
      }

      // Saturday shorter schedule: only p1..p4 exist by default
      if(isSat && (c.id === "p5" || c.id === "p6" || c.id === "p7" || c.id === "ctp")){
        if(satEvenWeek){
          // Even week for classes III-V: show blank
          grid.appendChild(el("div", { class: "rg-cell pm muted", style: posStyle }, [
            el("span", { text: "—" })
          ]));
        } else {
          // Odd week or not class III-V: show actual period content
          const cell = resolveCell(ck, d, c.id);
          if(!cell || cell.blank){
            grid.appendChild(el("div", { class: "rg-cell pm muted", style: posStyle }, [
              el("span", { text: "—" })
            ]));
          } else {
            grid.appendChild(el("div", { class: "rg-cell pm muted", style: posStyle }, [
              el("span", { text: cell.subject || "—" })
            ]));
          }
        }
        return;
      }

      // CTP cell
      if(c.id === "ctp"){
        grid.appendChild(el("div", { class: "rg-cell pm ctp", style: posStyle }, [
          el("span", { text: "CTP" })
        ]));
        return;
      }

      const cell = resolveCell(ck, d, c.id);
      if(cell && cell.span > 1){
        const endIdx = Math.min(cols.length - 1, cIdx + cell.span - 1);
        const gridSpan = colPosition(endIdx) - colPos + 1;
        posStyle = `grid-column:${colPos} / span ${gridSpan};grid-row:${rowPos};`;
        spanSkip = cell.span - 1;
      }
      const satP = isSat ? satPeriods.find(x=>x.id===c.id) : null;
      const satTimeHint = satP ? `${to12(satP.start)}–${to12(satP.end)}` : null;

      // Blank slot
      if(!cell){
        const box = el("div", {
          class: "rg-cell" + (c.pm ? " pm" : "") + " muted" + (isSat ? " is-sat-cell" : "") + (UI.editMode ? " edit-ready" : ""),
          style: posStyle,
          title: UI.editMode ? "Click to add a class" : "No class scheduled"
        }, [
          el("span", { text: UI.editMode ? "+ Add" : "—" }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]);
        if(UI.editMode){
          box.addEventListener("click", ev => openEditCellPopover(ev.currentTarget, ck, d, c.id, null));
        }
        grid.appendChild(box);
        return;
      }

      // Non-coverable activity (DDMR, HAPPY HOURS, PERFORMING ARTS)
      if(cell.noncoverable){
        const box = el("div", {
          class: "rg-cell" + (c.pm ? " pm" : "") + (UI.editMode ? " edit-ready" : ""),
          style: posStyle
        }, [
          el("div", { class: "c-subj", text: cell.subject }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]);
        if(UI.editMode){
          box.addEventListener("click", ev => openEditCellPopover(ev.currentTarget, ck, d, c.id, cell));
        }
        grid.appendChild(box);
        return;
      }

      // Regular teaching slot (check absence & cover)
      const isAbs = cell.teacherId ? isTeacherAbsentAtPeriod(d, cell.teacherId, c.id) : false;
      const isProtectedCT = STATE.protectCT && cell.subject === "CT";
      const cover = getCover(d, ck, c.id);

      if((isAbs && !isProtectedCT) || cover){
        const box = el("div", {
          class: "rg-cell " + (cover ? "is-covered" : "is-uncovered") + (UI.editMode ? " edit-ready" : "") + nowCls,
          style: posStyle
        });
        if(nowBadge) box.appendChild(nowBadge);
        const topRow = el("div", { class: "c-top-row" }, [
          el("span", { class: "c-subj", text: cell.subject }),
          isAbs ? el("span", { class: "c-absent-pill", text: "ABSENT" }) : null
        ]);
        box.appendChild(topRow);
        box.appendChild(el("div", { class: "c-teacher", text: teacherName(cell.teacherId) }));

        const covRow = el("div", { class: "c-cover-row" });
        if(cover){
          covRow.appendChild(el("span", { class: "c-cover-txt", text: `Cover: ${teacherShortName(cover.teacherId)}`, title: `Cover: ${teacherName(cover.teacherId)}` }));
        } else {
          covRow.appendChild(el("span", { class: "c-uncov-txt", text: "Ask Office" }));
        }
        const pencil = el("button", {
          type: "button",
          class: "c-pencil",
          title: "Change cover teacher",
          "aria-label": "Change cover teacher",
          onclick: ev => {
            ev.stopPropagation();
            openSubstitutePopover(ev.currentTarget, ck, d, c.id, cell);
          }
        }, [pencilSvg()]);
        covRow.appendChild(pencil);
        box.appendChild(covRow);

        box.addEventListener("click", ev => {
          if(UI.editMode) openEditCellPopover(ev.currentTarget, ck, d, c.id, cell);
          else openSubstitutePopover(ev.currentTarget, ck, d, c.id, cell);
        });
        grid.appendChild(box);
      } else {
        const box = el("div", {
          class: "rg-cell" + (c.pm ? " pm" : "") + (isSat ? " is-sat-cell" : "") + (UI.editMode ? " edit-ready" : "") + nowCls,
          style: posStyle
        }, [
          nowBadge,
          el("div", { class: "c-subj", text: cell.subject }),
          el("div", { class: "c-teacher", text: teacherName(cell.teacherId) }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]);
        if(UI.editMode){
          box.addEventListener("click", ev => openEditCellPopover(ev.currentTarget, ck, d, c.id, cell));
        }
        grid.appendChild(box);
      }
    });
  });
}

/* ---------------- ABSENT DESK (2-Click Workflow) ---------------- */
function renderAbsentDesk(){
  const day = STATE.currentDay;

  // Day pills
  const live = getLiveInfo();
  const dp = $("#absentDayPills");
  dp.innerHTML = "";
  RAW.days.forEach(d=>{
    const count = absentTeacherIds(d).size;
    dp.appendChild(el("button", {
      type: "button",
      class: "day-pill" + (d === day ? " active" : ""),
      text: count > 0 ? `${d} (${count})` : d,
      onclick: () => { _userManuallyPickedDay = true; STATE.currentDay = d; renderAll(); }
    }));
  });

  // Absence mode toggle + partial selectors
  $$("#absenceModeToggle .seg-btn").forEach(b=> b.classList.toggle("active", b.dataset.mode === UI.absenceMode));
  // Manual assign: allow marking any teacher as absent for the day
  const manualAssignBtn = el("button", {
    type: "button",
    class: "cta-secondary",
    text: "Manual Assign",
    onclick: () => {
      const teacherPrompt = prompt("Enter teacher name or ID to mark as absent:");
      if(teacherPrompt && teacherPrompt.trim()){
        const tid = teacherPrompt.trim();
        // Check if teacher exists in STATE.teachers
        if(STATE.teachers[tid] || RAW.teachers[tid]){
          toggleTeacherAbsence(tid);
          showToast(`${teacherName(tid)} marked as absent`);
          renderAbsentDesk();
        } else {
          showToast("Teacher not found in database");
        }
      }
    }
  });
  $("#clearAbsentBtn").after(manualAssignBtn);
  const pb = $("#partialBar");
  pb.classList.toggle("hidden", UI.absenceMode !== "partial");
  const coverable = periodsFor(day).filter(p=>p.coverable);
  const validIds = coverable.map(p=>p.id);
  if(!validIds.includes(UI.partialFrom)) UI.partialFrom = validIds[0];
  if(!validIds.includes(UI.partialTo)) UI.partialTo = validIds[validIds.length - 1];
  if(validIds.indexOf(UI.partialFrom) > validIds.indexOf(UI.partialTo)) UI.partialTo = UI.partialFrom;
  const fs = $("#absFromSelect"), ts = $("#absToSelect");
  fs.innerHTML = ""; ts.innerHTML = "";
  coverable.forEach(p=>{
    fs.appendChild(el("option", { value: p.id, text: `${periodShort(day, p.id)} (${to12(p.start)})` }));
    ts.appendChild(el("option", { value: p.id, text: `${periodShort(day, p.id)} (${to12(p.end)})` }));
  });
  fs.value = UI.partialFrom; ts.value = UI.partialTo;

  // Summary strip + Live Today / Jump to Today / Sunday pill
  const slots = affectedSlots(day);
  const absCount = absentTeacherIds(day).size;
  const covCount = slots.filter(s=>!!getCover(day, s.classKey, s.pid)).length;
  const uncCount = slots.length - covCount;
  const sum = $("#absentSummaryStrip");
  sum.innerHTML = "";
  sum.appendChild(el("span", { text: `${DAY_FULL[day]}:` }));
  if(live.isSunday && day === "Mon"){
    sum.appendChild(el("span", { class: "sunday-pill", text: "Sunday (School Closed) • Showing Mon" }));
  } else if(day === live.dayKey){
    sum.appendChild(el("span", { class: "live-today-pill", text: "● LIVE TODAY" }));
  } else {
    sum.appendChild(el("button", {
      type: "button",
      class: "jump-today-btn",
      text: `Jump to Today (${live.dayKey})`,
      onclick: () => { _userManuallyPickedDay = false; STATE.currentDay = live.dayKey; renderAll(); }
    }));
  }
  sum.appendChild(buildLiveBadge());
  sum.appendChild(el("span", { text: `${absCount} Absent` }));
  sum.appendChild(el("span", { text: "•" }));
  sum.appendChild(el("span", { text: `${covCount} Covered` }));
  sum.appendChild(el("span", { text: "•" }));
  sum.appendChild(el("span", {
    class: uncCount === 0 ? "badge-ok" : "badge-alert",
    text: uncCount === 0 ? "✓ All Supervised" : `${uncCount} Uncovered`
  }));

  // Teacher cards
  const grid = $("#teacherCardsGrid");
  grid.innerHTML = "";
  const q = UI.absentSearch.trim().toLowerCase();
  const ids = sortedTeacherIds().sort((a,b)=>{
    const aa = !!getAbsenceEntry(day, a), bb = !!getAbsenceEntry(day, b);
    if(aa !== bb) return aa ? -1 : 1;
    return teacherName(a).localeCompare(teacherName(b));
  });
  let shown = 0;
  ids.forEach(tid=>{
    const name = teacherName(tid);
    const subj = primarySubjectOf(tid);
    if(q && !name.toLowerCase().includes(q) && !subj.toLowerCase().includes(q)) return;
    shown++;
    const absEntry = getAbsenceEntry(day, tid);
    const isAbs = !!absEntry;
    const card = el("button", {
      type: "button",
      class: "t-card" + (isAbs ? " is-absent" : ""),
      onclick: () => toggleTeacherAbsence(tid)
    });
    card.appendChild(el("div", { class: "t-card-name", text: name }));
    // Subject no longer shown separately; name contains the full given name
    // (salutations stripped by stripSalutations UPDATED_NAMES mappings)
    const st = el("div", { class: "t-card-status" });
    if(isAbs){
      st.appendChild(el("span", { class: "pill-absent", text: "ABSENT" }));
      if(absEntry.mode === "partial"){
        st.appendChild(el("span", { class: "free-note", text: `${periodShort(day, absEntry.from)}–${periodShort(day, absEntry.to)}` }));
      }
    } else {
      st.appendChild(el("span", { class: "pill-present", text: "Present" }));
      const frees = freePeriodsOn(day, tid);
      if(frees.length){
        st.appendChild(el("span", { class: "free-note", text: `Free: ${frees.slice(0,3).join(", ")}${frees.length > 3 ? " +" + (frees.length - 3) : ""}` }));
      }
    }
    card.appendChild(st);
    grid.appendChild(card);
  });
  if(shown === 0){
    grid.appendChild(el("div", { style: "grid-column:1/-1;text-align:center;padding:24px;font-weight:600;color:var(--ink-muted);", text: `No teacher matches "${UI.absentSearch.trim()}".` }));
  }

  // Affected periods list below
  const affBox = $("#affectedBox");
  affBox.innerHTML = "";
  if(slots.length > 0){
    affBox.appendChild(el("h3", { class: "affected-title", text: `${DAY_FULL[day]} Affected Periods (${slots.length})` }));
    const list = el("div", { class: "affected-list" });
    slots.forEach(s=>{
      const cov = getCover(day, s.classKey, s.pid);
      const cell = resolveCell(s.classKey, day, s.pid);
      const item = el("div", { class: "aff-item" + (cov ? "" : " uncov") });
      item.appendChild(el("div", { style: "min-width:0;" }, [
        el("div", { class: "c-subj", text: `${classLabel(s.classKey)} • ${periodShort(day, s.pid)} — ${s.subject}` }),
        el("div", { class: "c-teacher", text: `${teacherName(s.teacherId)} (Absent)${cov ? " Cover: " + teacherName(cov.teacherId) : ""}` })
      ]));
      const btn = el("button", {
        type: "button",
        class: "c-pencil",
        title: "Change cover teacher",
        onclick: ev => openSubstitutePopover(ev.currentTarget, s.classKey, day, s.pid, cell)
      }, [pencilSvg()]);
      item.appendChild(btn);
      list.appendChild(item);
    });
    affBox.appendChild(list);
  }
}

function toggleTeacherAbsence(tid){
  requireAdmin(() => {
    const day = STATE.currentDay;
    if(!STATE.absences[day]) STATE.absences[day] = [];
    const idx = STATE.absences[day].findIndex(a=>a.teacherId === tid);
    if(idx >= 0){
      STATE.absences[day].splice(idx, 1);
      rollbackAbsentCovers(day);
      showToast(`${teacherName(tid)} marked Present`);
    } else {
      if(UI.absenceMode === "partial"){
        STATE.absences[day].push({ teacherId: tid, mode: "partial", from: UI.partialFrom, to: UI.partialTo });
        showToast(`${teacherName(tid)} absent (${periodShort(day, UI.partialFrom)}–${periodShort(day, UI.partialTo)})`);
      } else {
        STATE.absences[day].push({ teacherId: tid, mode: "full" });
        showToast(`${teacherName(tid)} marked Absent`);
      }
      rollbackAbsentCovers(day);
    }
    renderAll();
  }, "Absent Desk");
}

const TEACHER_DROPDOWN_LABELS = {
  principal: "Principal (Riya Bannerjee)",
  soumya_ghosh: "Soumya Ghosh (Senior Coordinator)",
  dc: "Dippanita Chakrabarti (Secondary Coordinator)",
  ss: "Subhadeep Shina (Librarian)",
  pratima_maam: "Pratima (Assistant Librarian)",
  b_sardar: "Bishwanath Sardar (PHE)",
  t_paul: "Tania Paul (PHE)",
  aparabita_mukherjee: "Aparajita Mukherjee (Class 1-2 Coordinator)"
};
function teacherDropdownLabel(id){
  return TEACHER_DROPDOWN_LABELS[id] || teacherName(id);
}

/* ---------------- TEACHERS VIEW (Schedule & Free-Period Lookup) ---------------- */
function renderTeachersView(){
  const sel = $("#teacherLookupSelect");
  const ids = sortedTeacherIds();
  const prevVal = sel.value;
  // Rebuild options cleanly whenever names, roles, or teacher count change
  const sig = ids.map(id => `${id}:${teacherDropdownLabel(id)}`).join("|");
  if(sel.dataset.sig !== sig){
    sel.innerHTML = "";
    ids.forEach(id=> sel.appendChild(el("option", { value: id, text: teacherDropdownLabel(id) })));
    sel.dataset.sig = sig;
  }
  if(!STATE.teachers[UI.selectedTeacher]) UI.selectedTeacher = ids[0] || prevVal;
  sel.value = UI.selectedTeacher;
  const tid = UI.selectedTeacher;
  const tIdx = Math.max(0, ids.indexOf(tid));

  const idxPill = $("#teacherIndexPill");
  if(idxPill) idxPill.textContent = `${tIdx + 1} / ${ids.length}`;

  // Gather rich weekly & today stats for selected teacher
  const live = getLiveInfo();
  const today = live.dayKey;
  const activePeriodId = currentActivePeriodId(live.dayKey);
  let weekPeriods = 0;
  let weekFree = 0;
  let weekCovers = 0;
  let todayFree = 0;
  let todayClasses = 0;
  let todayCovers = 0;
  let homeroomClass = null;

  RAW.days.forEach(d=>{
    const teachIds = d === "Sat" ? ["p1","p2","p3","p4"] : ["p1","p2","p3","p4","p5","p6","p7"];
    teachIds.forEach(pid=>{
      const isAbs = isTeacherAbsentAtPeriod(d, tid, pid);
      const reg = regularBookingsAt(d, pid).find(b=>b.teacherId===tid);
      const covCk = teacherCoveringElsewhere(d, pid, tid, "__none__");
      if(reg && !homeroomClass && reg.subject === "CT") homeroomClass = reg.classKey;
      if(reg){
        weekPeriods++;
        if(d === today) todayClasses++;
      } else if(covCk){
        weekCovers++;
        if(d === today) todayCovers++;
      } else if(!isAbs){
        weekFree++;
        if(d === today) todayFree++;
      }
    });
  });
  const isAbsToday = !!getAbsenceEntry(today, tid);

  // Populate live stat pills on right side of header
  const stats = $("#teacherStatPills");
  if(stats){
    stats.innerHTML = "";
    stats.appendChild(buildLiveBadge());
    if(isAbsToday){
      stats.appendChild(el("span", { class: "stat-pill is-alert", text: "ABSENT Today" }));
    }
    if(homeroomClass){
      stats.appendChild(el("span", {
        class: "stat-pill is-clickable",
        title: `Open ${classLabel(homeroomClass)} timetable`,
        text: `CT: ${classLabel(homeroomClass)}`,
        onclick: ()=>{
          STATE.selectedClass = homeroomClass;
          UI.activeTab = "timetable";
          renderAll();
        }
      }));
    }
    stats.appendChild(el("span", { class: "stat-pill", text: `${weekPeriods} Periods / wk` }));
    stats.appendChild(el("span", { class: "stat-pill is-free", text: `${todayFree} Free Today` }));
    if(todayCovers > 0 || weekCovers > 0){
      stats.appendChild(el("span", { class: "stat-pill is-cover", text: `${todayCovers} Cover Today${weekCovers > todayCovers ? ` (${weekCovers}/wk)` : ""}` }));
    }
  }

  // Render horizontal Mon–Sat register for selected teacher
  const grid = $("#teacherRegisterGrid");
  grid.innerHTML = "";
  const cols = [
    { id: "assembly", label: "Assembly", time: "8:40–8:50", pm: false },
    { id: "zero", label: "Zero", time: "8:50–9:00", pm: false },
    { id: "p1", label: "1", time: "9:00", pm: false },
    { id: "p2", label: "2", time: "9:40", pm: false },
    { id: "p3", label: "3", time: "10:20", pm: false },
    { id: "p4", label: "4", time: "11:30", pm: true },
    { id: "p5", label: "5", time: "12:10", pm: true },
    { id: "p6", label: "6", time: "12:50", pm: true },
    { id: "p7", label: "7", time: "1:30", pm: true },
    { id: "ctp", label: "CTP", time: "2:10", pm: true }
  ];
  grid.appendChild(el("div", { class: "rg-head", style: "grid-column:1;grid-row:1;" }, [el("span", { class: "rg-head-label", text: "DAYS" })]));
  cols.forEach((c, idx)=>{
    const colPos = idx < 5 ? idx + 2 : idx + 3;
    grid.appendChild(el("div", { class: "rg-head" + (c.pm ? " pm" : ""), style: `grid-column:${colPos};grid-row:1;` }, [
      el("span", { class: "rg-head-label", text: c.label }),
      el("span", { class: "rg-head-time", text: c.time })
    ]));
  });
  grid.appendChild(el("div", { class: "rg-break", title: "Recess Break: 11:00–11:30 AM (Mon–Fri only)" }, [
    el("span", { class: "rg-break-text", text: "RECESS" }),
    el("span", { class: "rg-break-time", text: "11:00–11:30" })
  ]));
  grid.appendChild(el("div", {
    class: "rg-break-sat",
    style: "grid-column:7;grid-row:7;",
    title: "No Recess on Saturday"
  }, [el("span", { class: "rg-break-sat-txt", text: "NO RECESS" })]));

  RAW.days.forEach((d, rIdx)=>{
    const rowPos = rIdx + 2;
    const isSat = d === "Sat";
    const isTodayRow = !live.isSunday && d === live.dayKey;
    const satPeriods = isSat ? RAW.saturdayPeriods : null;
    grid.appendChild(el("div", { class: "rg-day" + (isSat ? " is-sat" : "") + (isTodayRow ? " is-today" : ""), style: `grid-column:1;grid-row:${rowPos};` }, [
      el("span", { text: DAY_FULL[d].toUpperCase() }),
      isTodayRow ? el("span", { class: "today-chip", text: "TODAY" }) : null
    ]));
    cols.forEach((c, cIdx)=>{
      const colPos = cIdx < 5 ? cIdx + 2 : cIdx + 3;
      const posStyle = `grid-column:${colPos};grid-row:${rowPos};`;
      const isNowCell = isTodayRow && activePeriodId === c.id;
      const nowCls = isNowCell ? " is-current-period" : "";
      const nowBadge = isNowCell ? el("span", { class: "now-chip", text: "NOW" }) : null;

      if(c.id === "assembly"){
        const asmTime = isSat ? "10:45–10:55" : "8:40–8:50";
        grid.appendChild(el("div", { class: "rg-cell muted" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("span", { class: "c-time-tag" + (isSat ? " sat-badge" : ""), text: asmTime })
        ]));
        return;
      }
      if(c.id === "zero"){
        const zeroTime = isSat ? "10:55–11:00" : null;
        grid.appendChild(el("div", { class: "rg-cell muted" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("div", { class: "c-subj", style: "font-size:10.5px;", text: "Meditation" }),
          el("div", { class: "c-teacher", style: "font-size:9.8px;", text: "Everyone" }),
          zeroTime ? el("span", { class: "c-time-tag sat-badge", text: zeroTime }) : null
        ]));
        return;
      }
      if(isSat && (c.id === "p5" || c.id === "p6" || c.id === "p7" || c.id === "ctp")){
        grid.appendChild(el("div", { class: "rg-cell pm muted", style: posStyle }, [
          el("span", { text: "—" })
        ]));
        return;
      }
      if(c.id === "ctp"){
        grid.appendChild(el("div", { class: "rg-cell pm ctp" + nowCls, style: posStyle }, [
          nowBadge,
          el("span", { text: "CTP" })
        ]));
        return;
      }

      const satP = isSat ? satPeriods.find(x=>x.id===c.id) : null;
      const satTimeHint = satP ? `${to12(satP.start)}–${to12(satP.end)}` : null;
      const isAbs = isTeacherAbsentAtPeriod(d, tid, c.id);
      const reg = regularBookingsAt(d, c.id).find(b=>b.teacherId===tid);
      const covCk = teacherCoveringElsewhere(d, c.id, tid, "__none__");

      if(isAbs){
        grid.appendChild(el("div", { class: "rg-cell is-uncovered" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("span", { class: "c-absent-pill", text: "ABSENT" }),
          reg ? el("span", { class: "c-teacher", text: classLabel(reg.classKey) }) : null,
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]));
      } else if(covCk){
        const box = el("div", {
          class: "rg-cell t-cell-cover is-jumpable" + (isSat ? " is-sat-cell" : "") + nowCls,
          style: posStyle,
          title: `Click to open ${classLabel(covCk)} timetable`,
          onclick: ()=>{
            STATE.selectedClass = covCk;
            UI.activeTab = "timetable";
            renderAll();
          }
        }, [
          nowBadge,
          el("div", { class: "c-subj", text: classLabel(covCk) }),
          el("div", { class: "c-cover-txt", text: "Cover Assigned" }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]);
        grid.appendChild(box);
      } else if(reg){
        const box = el("div", {
          class: "rg-cell t-cell-class is-jumpable" + (c.pm ? " pm" : "") + (isSat ? " is-sat-cell" : "") + nowCls,
          style: posStyle,
          title: `Click to open ${classLabel(reg.classKey)} timetable`,
          onclick: ()=>{
            STATE.selectedClass = reg.classKey;
            UI.activeTab = "timetable";
            renderAll();
          }
        }, [
          nowBadge,
          el("div", { class: "c-subj", text: classLabel(reg.classKey) }),
          el("div", { class: "t-subj-chip", text: reg.subject }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]);
        grid.appendChild(box);
      } else {
        grid.appendChild(el("div", { class: "rg-cell t-cell-free" + (isSat ? " is-sat-cell" : "") + nowCls, style: posStyle }, [
          nowBadge,
          el("span", { class: "t-free-chip", text: "FREE" }),
          satTimeHint ? el("span", { class: "c-time-tag sat-badge", text: satTimeHint }) : null
        ]));
      }
    });
  });
}

/* ---------------- INLINE POPOVERS ---------------- */
function positionPopover(pop, anchor){
  const rect = anchor.getBoundingClientRect();
  const w = pop.offsetWidth || 320;
  const h = Math.min(pop.offsetHeight || 340, window.innerHeight - 40);
  let left = Math.max(12, Math.min(rect.left, window.innerWidth - w - 12));
  let top = rect.bottom + 8;
  if(top + h > window.innerHeight - 16){
    top = Math.max(14, rect.top - h - 8);
  }
  pop.style.left = left + "px";
  pop.style.top = top + "px";
}
function closePopover(){
  $("#popBackdrop").classList.add("hidden");
  $("#inlinePopover").classList.add("hidden");
  $("#inlinePopover").innerHTML = "";
}

/* 1. Edit Cell Popover (Edit Mode) */
function openEditCellPopover(anchor, ck, day, pid, cell){
  if(!requireAdmin(() => openEditCellPopover(anchor, ck, day, pid, cell), "Edit Cell")) return;
  const pop = $("#inlinePopover");
  pop.innerHTML = "";

  pop.appendChild(el("div", { class: "pop-head" }, [
    el("div", {}, [
      el("div", { class: "pop-title", text: `Edit ${classLabel(ck)} • ${DAY_FULL[day]} ${periodShort(day, pid)}` }),
                  el("div", { class: "pop-sub", text: "Saves straight to the live cloud timetable" })
    ]),
    el("button", { type: "button", class: "pop-close", text: "×", onclick: closePopover })
  ]));

  const body = el("div", { class: "pop-body" });
  const subjInput = el("input", {
    type: "text",
    class: "field-input",
    list: "subjectSuggestions",
    value: cell ? (cell.subject || "") : "",
    placeholder: "e.g. MATH, ENG, HIST"
  });
  body.appendChild(el("label", { class: "field-label" }, ["Subject", subjInput]));

  const teacherSel = el("select", { class: "field-select" });
  teacherSel.appendChild(el("option", { value: "", text: "— Activity / No Teacher —" }));
  const cands = rankedCandidates(day, pid, ck, subjInput.value);
  const freeList = cands.filter(c=>c.status === "free" || (cell && cell.teacherId === c.id));
  const busyList = cands.filter(c=>c.status !== "free" && !(cell && cell.teacherId === c.id));

  if(freeList.length){
    const g1 = el("optgroup", { label: `Free Teachers (${freeList.length})` });
    freeList.forEach(c=> g1.appendChild(el("option", { value: c.id, text: `${c.name} (${c.subj})` })));
    teacherSel.appendChild(g1);
  }
  if(busyList.length){
    const g2 = el("optgroup", { label: "Busy / Absent Teachers" });
    busyList.forEach(c=> g2.appendChild(el("option", { value: c.id, text: `${c.name} — ${c.status.replace("busy:","In ").replace("covering:","Covering ")}` })));
    teacherSel.appendChild(g2);
  }
  teacherSel.value = cell && cell.teacherId ? cell.teacherId : "";
  body.appendChild(el("label", { class: "field-label" }, ["Teacher (Free at top)", teacherSel]));
  pop.appendChild(body);

  pop.appendChild(el("div", { class: "pop-foot" }, [
    el("button", {
      type: "button",
      class: "pop-btn danger",
      text: "Mark Blank / Free",
      onclick: () => {
        if(!STATE.routines[ck][day]) STATE.routines[ck][day] = {};
        STATE.routines[ck][day][pid] = { subject: null, code: null, blank: true };
        clearCover(day, ck, pid);
        closePopover();
        rebuildCaches();
        renderAll();
        showToast(`${classLabel(ck)} ${DAY_FULL[day]} ${periodShort(day, pid)} set Blank`);
      }
    }),
    el("div", { style: "display:flex;gap:6px;" }, [
      el("button", { type: "button", class: "pop-btn", text: "Cancel", onclick: closePopover }),
      el("button", {
        type: "button",
        class: "pop-btn primary",
        text: "Save",
        onclick: () => {
          const subj = subjInput.value.trim();
          const tid = teacherSel.value;
          if(!subj){ showToast("Please enter a subject or click Mark Blank"); return; }
          if(!STATE.routines[ck][day]) STATE.routines[ck][day] = {};
          if(!tid){
            STATE.routines[ck][day][pid] = { subject: subj, code: null, noncoverable: true };
          } else {
            STATE.routines[ck][day][pid] = { subject: subj, code: teacherCodeFor(tid) };
          }
          rollbackAbsentCovers(day);
          closePopover();
          rebuildCaches();
          renderAll();
          showToast(`Saved ${subj} for ${classLabel(ck)} ${periodShort(day, pid)}`);
        }
      })
    ])
  ]));

  $("#popBackdrop").classList.remove("hidden");
  pop.classList.remove("hidden");
  positionPopover(pop, anchor);
  subjInput.focus();
}

/* 2. Substitute Picker Popover (1-Click Cover Change) */
function openSubstitutePopover(anchor, ck, day, pid, cell){
  if(!requireAdmin(() => openSubstitutePopover(anchor, ck, day, pid, cell), "Reassign Substitute")) return;
  const pop = $("#inlinePopover");
  pop.innerHTML = "";
  const current = getCover(day, ck, pid);

  pop.appendChild(el("div", { class: "pop-head" }, [
    el("div", {}, [
      el("div", { class: "pop-title", text: `Cover: ${classLabel(ck)} • ${day} ${periodShort(day, pid)}` }),
      el("div", { class: "pop-sub", text: `${cell.subject} — Regular: ${teacherName(cell.teacherId)}` })
    ]),
    el("button", { type: "button", class: "pop-close", text: "×", onclick: closePopover })
  ]));

  const list = el("div", { class: "pop-list" });
  const cands = rankedCandidates(day, pid, ck, cell.subject);
  const free = cands.filter(c=>c.status === "free");
  const busy = cands.filter(c=>c.status.startsWith("busy:") || c.status.startsWith("covering:"));

  function makeOpt(c, isFree){
    const selected = current && current.teacherId === c.id;
    const tag = isFree ? "Free" : c.status.replace("busy:","In ").replace("covering:","Cover ");
    return el("button", {
      type: "button",
      class: "pop-opt" + (selected ? " selected" : ""),
      onclick: () => {
        setCover(day, ck, pid, c.id, "manual", !!(current && current.pinned));
        closePopover();
        renderAll();
        showToast(`${teacherName(c.id)} assigned to ${classLabel(ck)} ${periodShort(day, pid)}`);
      }
    }, [
      el("div", {}, [
        el("div", { class: "pop-opt-name", text: c.name }),
        el("div", { class: "pop-opt-sub", text: c.subj + (c.loadToday ? ` • ${c.loadToday} cover` : "") })
      ]),
      el("span", { class: "opt-tag " + (isFree ? "free" : "busy"), text: tag })
    ]);
  }

  list.appendChild(el("div", { class: "pop-group-lbl", text: `Free Teachers (${free.length})` }));
  if(!free.length){
    list.appendChild(el("div", { style: "padding:6px 10px;font-size:12px;color:var(--ink-muted);font-style:italic;", text: "No free teacher available." }));
  } else {
    free.forEach(c=> list.appendChild(makeOpt(c, true)));
  }
  if(busy.length){
    list.appendChild(el("div", { class: "pop-group-lbl", style: "margin-top:4px;", text: "Busy Teachers (If Needed)" }));
    busy.forEach(c=> list.appendChild(makeOpt(c, false)));
  }
  pop.appendChild(list);

  if(current){
    pop.appendChild(el("div", { class: "pop-foot" }, [
      el("button", {
        type: "button",
        class: "pop-btn",
        text: current.pinned ? "Unpin" : "Pin Cover",
        onclick: () => {
          overridesFor(day)[ovKey(ck, pid)].pinned = !current.pinned;
          closePopover();
          renderAll();
          showToast(current.pinned ? "Cover unpinned" : "Cover pinned");
        }
      }),
      el("button", {
        type: "button",
        class: "pop-btn danger",
        text: "Clear Cover",
        onclick: () => {
          clearCover(day, ck, pid);
          closePopover();
          renderAll();
          showToast("Cover cleared");
        }
      })
    ]));
  }

  $("#popBackdrop").classList.remove("hidden");
  pop.classList.remove("hidden");
  positionPopover(pop, anchor);
}

/* ---------------- Clean Ink-Friendly Print / PDF ---------------- */
function buildPrintSheet(){
  const host = $("#printSheet");
  host.innerHTML = "";
  const ck = STATE.selectedClass;

  host.appendChild(el("div", { class: "ps-head" }, [
    el("img", { class: "ps-logo", src: "./assets/school-emblem.png", alt: "Santipur Public School Emblem" }),
    el("div", {}, [
      el("h1", { class: "ps-title", text: STATE.school.name }),
      el("p", { class: "ps-sub", text: `A Senior Secondary School • CBSE Aff. No. ${STATE.school.cbse} • Session ${STATE.school.session}` })
    ]),
    el("div", { class: "ps-right" }, [
      el("div", { text: `${classLabel(ck)} — Weekly Timetable` }),
      el("div", { text: `Printed: ${new Date().toLocaleDateString()}` })
    ])
  ]));

  const cols = [
    { id:"assembly", label:"Assembly", time:"8:40–8:50" },
    { id:"zero", label:"Zero Period", time:"8:50–9:00" },
    { id:"p1", label:"1", time:"9:00–9:40" },
    { id:"p2", label:"2", time:"9:40–10:20" },
    { id:"p3", label:"3", time:"10:20–11:00" },
    { id:"__break__", label:"RECESS", time:"11:00–11:30" },
    { id:"p4", label:"4", time:"11:30–12:10" },
    { id:"p5", label:"5", time:"12:10–12:50" },
    { id:"p6", label:"6", time:"12:50–1:30" },
    { id:"p7", label:"7", time:"1:30–2:10" },
    { id:"ctp", label:"CTP", time:"2:10–2:20" }
  ];

  const tbl = el("table", { class: "ps-tbl" });
  const theadRow = el("tr", {}, [el("th", { text: "DAY" })]);
  cols.forEach(c=> theadRow.appendChild(el("th", { text: c.id === "__break__" ? "" : `${c.label}\n${c.time}` })));
  tbl.appendChild(el("thead", {}, [theadRow]));

  const tbody = el("tbody");
  RAW.days.forEach((d, rIdx)=>{
    const tr = el("tr");
    tr.appendChild(el("td", { style: "font-weight:800;", text: DAY_FULL[d].toUpperCase() }));
    const isSat = d === "Sat";
    let spanSkip = 0;
    cols.forEach((c, cIdx)=>{
      if(spanSkip > 0){ spanSkip--; return; }
      if(c.id === "__break__"){
        if(rIdx === 0){
          tr.appendChild(el("td", { class: "ps-break", rowspan: "5", text: "RECESS" }));
        } else if(isSat){
          tr.appendChild(el("td", { style: "font-size:8px;color:#666;font-weight:700;", text: "—" }));
        }
        return;
      }
      if(c.id === "assembly"){ tr.appendChild(el("td", { text: isSat ? "10:45" : "8:40" })); return; }
      if(c.id === "zero"){ tr.appendChild(el("td", { style: "font-weight:700;", text: "Meditation Everyone" })); return; }
      if(isSat && (c.id === "p5" || c.id === "p6" || c.id === "p7" || c.id === "ctp")){ tr.appendChild(el("td", { text: "—" })); return; }
      if(c.id === "ctp"){ tr.appendChild(el("td", { text: "CTP" })); return; }
      const cell = resolveCell(ck, d, c.id);
      if(!cell){ tr.appendChild(el("td", { text: "—" })); return; }
      // Merged PDF cells (e.g. CLUB ACTIVITY P6–P7, DDMR P4–P5, SKILL EDUCATION Sat P3–P4)
      let colSpan = 1;
      if(cell.span > 1){
        let remaining = cell.span - 1;
        let j = cIdx;
        while(remaining > 0 && j + 1 < cols.length){
          j++;
          colSpan++;
          if(cols[j].id !== "__break__") remaining--;
        }
        spanSkip = colSpan - 1;
      }
      const spanAttr = colSpan > 1 ? { colspan: String(colSpan) } : null;
      if(cell.noncoverable){
        tr.appendChild(el("td", Object.assign({ text: cell.subject }, spanAttr || {})));
        return;
      }
      const isAbs = isTeacherAbsentAtPeriod(d, cell.teacherId, c.id);
      const cov = getCover(d, ck, c.id);
      const td = el("td", spanAttr);
      td.appendChild(el("div", { style: "font-weight:800;", text: cell.subject }));
      td.appendChild(el("div", { text: teacherName(cell.teacherId) + (isAbs ? " (ABSENT)" : "") }));
      if(cov) td.appendChild(el("div", { style: "font-weight:700;", text: `Cover: ${teacherName(cov.teacherId)}` }));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  host.appendChild(tbl);

  // Daily Substitution Summary (for active day)
  const day = STATE.currentDay;
  const slots = affectedSlots(day);
  host.appendChild(el("div", { class: "ps-h2", text: `Substitution Summary — ${DAY_FULL[day]}` }));
  if(!slots.length){
    host.appendChild(el("p", { style: "font-size:10.5px;margin:3px 0;", text: "No teacher absences recorded for " + DAY_FULL[day] + "." }));
  } else {
    const st = el("table", { class: "ps-tbl" });
    st.appendChild(el("thead", {}, [el("tr", {}, [
      el("th", { text: "Class" }), el("th", { text: "Period" }), el("th", { text: "Subject" }),
      el("th", { text: "Absent Teacher" }), el("th", { text: "Assigned Cover" })
    ])]));
    const sb = el("tbody");
    slots.forEach(s=>{
      const cov = getCover(day, s.classKey, s.pid);
      sb.appendChild(el("tr", {}, [
        el("td", { class: "ps-left", text: classLabel(s.classKey) }),
        el("td", { text: periodShort(day, s.pid) }),
        el("td", { class: "ps-left", text: s.subject }),
        el("td", { class: "ps-left", text: teacherName(s.teacherId) }),
        el("td", { class: "ps-left", style: "font-weight:700;", text: cov ? teacherName(cov.teacherId) : "UNCOVERED (Ask Office)" })
      ]));
    });
    st.appendChild(sb);
    host.appendChild(st);
  }

  host.appendChild(el("div", { class: "ps-foot" }, [
    el("div", { class: "ps-sig", text: "Substitution In-Charge" }),
    el("div", { class: "ps-sig", text: "Principal" })
  ]));
}

/* ---------------- CLOUD SYNC UI (ONLINE-ONLY) ---------------- */
const SYNC_LABELS = { local: "No Cloud", connecting: "Connecting…", synced: "Live Sync", offline: "No Internet" };
const SYNC_TIPS = {
  local: "Cloud database URL is not set.",
  connecting: "Connecting to live cloud database…",
  synced: "Live cloud sync is ON — changes sync across all devices automatically.",
  offline: "No internet connection — offline mode is turned off."
};
let _offlineOverlayTimer = null;
const OFFLINE_OVERLAY_GRACE_MS = 5000; // Wait 5 s of confirmed offline before blocking screen
function updateSyncUI(status){
  const st = SYNC_LABELS[status] ? status : "connecting";
  const btn = $("#syncBtn");
  if(btn){
    btn.classList.remove("local", "connecting", "synced", "offline");
    btn.classList.add(st);
    btn.title = SYNC_TIPS[st];
    btn.setAttribute("aria-label", "Live sync status: " + SYNC_LABELS[st]);
  }
  const lbl = $("#syncBtnLabel");
  if(lbl) lbl.textContent = SYNC_LABELS[st];
  const ov = $("#offlineOverlay");
  if(ov){
    if(st === "offline"){
      if(!_offlineOverlayTimer){
        _offlineOverlayTimer = setTimeout(()=>{
          _offlineOverlayTimer = null;
          if(window.SPSSync && window.SPSSync.getStatus() === "offline"){
            ov.classList.remove("hidden");
          }
        }, OFFLINE_OVERLAY_GRACE_MS);
      }
    } else {
      clearTimeout(_offlineOverlayTimer);
      _offlineOverlayTimer = null;
      ov.classList.add("hidden");
    }
  }
}

/* ---------------- WIRING ---------------- */
function wire(){
  $("#schoolName").addEventListener("input", e=>{ STATE.school.name = e.target.value; saveState(); });
  $("#schoolCBSE").addEventListener("input", e=>{ STATE.school.cbse = e.target.value; saveState(); });
  $("#schoolSession").addEventListener("input", e=>{ STATE.school.session = e.target.value; saveState(); });

  $("#classSelect").addEventListener("change", e=>{
    STATE.selectedClass = e.target.value;
    closePopover();
    renderAll();
  });

  $("#editModeBtn").addEventListener("click", ()=>{
    if(!UI.editMode){
      requireAdmin(() => {
        UI.editMode = true;
        UI.activeTab = "edit";
        closePopover();
        renderAll();
        showToast("Edit Mode ON — click any cell to edit");
      }, "Edit Mode");
      return;
    }
    UI.editMode = false;
    if(UI.activeTab === "edit") UI.activeTab = "timetable";
    closePopover();
    renderAll();
  });

  $$("#paletteToggle .palette-opt").forEach(b=> b.addEventListener("click", ()=>{
    STATE.theme = b.dataset.palette === "palette2" ? "palette2" : "palette1";
    applyPalette();
    saveState();
  }));

  $$("#dockNav .dock-btn").forEach(b=> b.addEventListener("click", ()=>{
    const tab = b.dataset.tab;
    if(tab === "edit" || tab === "absent"){
      const label = tab === "edit" ? "Edit Grid" : "Absent Desk";
      requireAdmin(() => {
        UI.activeTab = tab;
        if(tab === "edit") UI.editMode = true;
        closePopover();
        renderAll();
      }, label);
      return;
    }
    UI.activeTab = tab;
    if(tab === "timetable") UI.editMode = false;
    closePopover();
    renderAll();
  }));

  $("#absentSearch").addEventListener("input", e=>{
    UI.absentSearch = e.target.value;
    renderAbsentDesk();
  });
  $$("#absenceModeToggle .seg-btn").forEach(b=> b.addEventListener("click", ()=>{
    UI.absenceMode = b.dataset.mode;
    renderAbsentDesk();
  }));
  $("#absFromSelect").addEventListener("change", e=>{
    UI.partialFrom = e.target.value;
    const ids = periodsFor(STATE.currentDay).filter(p=>p.coverable).map(p=>p.id);
    if(ids.indexOf(UI.partialFrom) > ids.indexOf(UI.partialTo)) UI.partialTo = UI.partialFrom;
    renderAbsentDesk();
  });
  $("#absToSelect").addEventListener("change", e=>{
    UI.partialTo = e.target.value;
    const ids = periodsFor(STATE.currentDay).filter(p=>p.coverable).map(p=>p.id);
    if(ids.indexOf(UI.partialTo) < ids.indexOf(UI.partialFrom)) UI.partialFrom = UI.partialTo;
    renderAbsentDesk();
  });

  $("#autoAssignBtn").addEventListener("click", ()=>{
    requireAdmin(() => {
      const day = STATE.currentDay;
      if(absentTeacherIds(day).size === 0){
        showToast("Tap an absent teacher card first");
        return;
      }
      rollbackAbsentCovers(day);
      const res = autoAssign(day);
      renderAll();
      if(res.assigned > 0) showToast(`⚡ Auto-assigned ${res.assigned} cover${res.assigned === 1 ? "" : "s"}!`);
      else if(res.already === res.total && res.total > 0) showToast("All affected periods are covered ✓");
      else showToast("No free teacher available — ask office");
    }, "Auto-Assign Cover");
  });

  $("#clearAbsentBtn").addEventListener("click", ()=>{
    requireAdmin(() => {
      const day = STATE.currentDay;
      delete STATE.absences[day];
      delete STATE.overrides[day];
      closePopover();
      renderAll();
      showToast(`Cleared absences for ${DAY_FULL[day]}`);
    }, "Clear Absent");
  });

  const fsBtn = $("#fullscreenBtn");
  if(fsBtn) fsBtn.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFullscreenBtn);
  document.addEventListener("webkitfullscreenchange", syncFullscreenBtn);
  syncFullscreenBtn();

  $("#resetBtn").addEventListener("click", ()=>{
    requireAdmin(() => {
      if(!confirm("Clear all absences and cover assignments across all days? (Routine edits are kept.)")) return;
      STATE.absences = {};
      STATE.overrides = {};
      closePopover();
      renderAll();
      showToast("All absences & covers cleared");
    }, "Quick Reset");
  });

  const lockBtn = $("#lockBtn");
  if(lockBtn) lockBtn.addEventListener("click", ()=>{
    if(isAdminUnlocked()) lockAdmin();
    else requireAdmin(() => { updateLockUI(); showToast("Admin unlocked for this session"); }, "Admin Controls");
  });

  const authForm = $("#authForm");
  if(authForm){
    authForm.addEventListener("submit", async e=>{
      e.preventDefault();
      const inp = $("#authInput"), err = $("#authError");
      const val = inp ? inp.value : "";
      const hash = await sha256Hex(val);
      if(hash === ADMIN_PASSWORD_HASH){
        setAdminUnlocked(true);
        const fn = _pendingAdminAction;
        closeAuthModal();
        updateLockUI();
        showToast("Admin unlocked for this session");
        if(fn) fn();
      } else {
        if(err) err.classList.remove("hidden");
        authForm.classList.remove("shake");
        void authForm.offsetWidth; // restart CSS shake animation
        authForm.classList.add("shake");
        if(inp){ inp.value = ""; inp.focus(); }
      }
    });
  }
  const authCancel = $("#authCancelBtn");
  if(authCancel) authCancel.addEventListener("click", closeAuthModal);
  const authModal = $("#authModal");
  if(authModal) authModal.addEventListener("click", e=>{ if(e.target === authModal) closeAuthModal(); });

  const offlineRetry = $("#offlineRetryBtn");
  if(offlineRetry) offlineRetry.addEventListener("click", ()=>{
    if(window.SPSSync && typeof window.SPSSync.retry === "function"){
      updateSyncUI("connecting");
      window.SPSSync.retry();
    } else {
      location.reload();
    }
  });

  $("#teacherLookupSelect").addEventListener("change", e=>{
    UI.selectedTeacher = e.target.value;
    renderTeachersView();
  });
  const tPrev = $("#teacherPrevBtn");
  const tNext = $("#teacherNextBtn");
  if(tPrev) tPrev.addEventListener("click", ()=>{
    const ids = sortedTeacherIds();
    if(!ids.length) return;
    const i = Math.max(0, ids.indexOf(UI.selectedTeacher));
    UI.selectedTeacher = ids[(i - 1 + ids.length) % ids.length];
    renderTeachersView();
  });
  if(tNext) tNext.addEventListener("click", ()=>{
    const ids = sortedTeacherIds();
    if(!ids.length) return;
    const i = Math.max(0, ids.indexOf(UI.selectedTeacher));
    UI.selectedTeacher = ids[(i + 1) % ids.length];
    renderTeachersView();
  });

  $("#printBtn").addEventListener("click", ()=>{
    buildPrintSheet();
    window.print();
  });
  window.addEventListener("beforeprint", buildPrintSheet);

  $("#popBackdrop").addEventListener("click", closePopover);
  const badgeBtn = $("#creatorBadgeBtn");
  const lightbox = $("#logoLightbox");
  function toggleLogoLightbox(forceOpen){
    const open = typeof forceOpen === "boolean" ? forceOpen : !lightbox.classList.contains("open");
    lightbox.classList.toggle("open", open);
    badgeBtn.setAttribute("aria-expanded", String(open));
  }
  badgeBtn.addEventListener("click", () => toggleLogoLightbox());
  lightbox.addEventListener("click", () => toggleLogoLightbox(false));
  window.addEventListener("keydown", e=>{
    if(e.key === "Escape"){
      closePopover();
      closeAuthModal();
      toggleLogoLightbox(false);
    }
  });
}

function init(){
  loadState();
  rebuildCaches();
  wire();
  renderAll();

  // Start Real Live Internet Time engine (IST / Asia/Kolkata)
  if(window.SPSLiveTime && typeof window.SPSLiveTime.init === "function"){
    window.SPSLiveTime.init((info)=>{
      const changedDay = _lastLiveDayKey !== info.dayKey;
      if(changedDay){
        _lastLiveDayKey = info.dayKey;
        if(!_userManuallyPickedDay){
          STATE.currentDay = info.dayKey;
        }
      }
      renderAll();
    });
  }
  // 60-second tick for active period highlight & midnight IST rollover
  if(_liveTicker) clearInterval(_liveTicker);
  _liveTicker = setInterval(()=>{
    const info = getLiveInfo();
    if(_lastLiveDayKey && info.dayKey !== _lastLiveDayKey){
      const prev = _lastLiveDayKey;
      _lastLiveDayKey = info.dayKey;
      if(STATE.currentDay === prev || !_userManuallyPickedDay){
        STATE.currentDay = info.dayKey;
        _userManuallyPickedDay = false;
      }
      showToast(`New day in IST: ${DAY_FULL[info.dayKey]}`);
    }
    if(UI.activeTab === "timetable" || UI.activeTab === "edit") renderDaysPeriodsGrid();
    else if(UI.activeTab === "absent") renderAbsentDesk();
  }, 60000);

  // Start online-only Firebase Cloud Sync (offline mode disabled)
  updateSyncUI(window.SPSSync ? window.SPSSync.getStatus() : "connecting");
  if(window.SPSSync && typeof window.SPSSync.init === "function"){
    window.SPSSync.init((remoteState)=>{
      if(!remoteState || typeof remoteState !== "object") return;
      _applyingRemote = true;
      const keepDay = STATE.currentDay;
      STATE = Object.assign(freshState(), remoteState);
      STATE.currentDay = keepDay;
      migrateTeacherIdentities();
      const scheduleFixed = migrateWeekendScheduleFix();
      rebuildCaches();
      renderAll();
      _applyingRemote = false;
      if(scheduleFixed){
        // Push the corrected Wednesday / Friday / Saturday rows to the live cloud state.
        _preBootDirty = true;
        _lastSavedSig = "";
        if(_bootSyncReady) saveState();
      }
      showToast("Timetable synced from another device");
    }, {
      getState: ()=>STATE,
      onStatus: (status)=>{
        if(status === "synced"){
          _bootSyncReady = true;
          if(_preBootDirty){ _preBootDirty = false; saveState(); }
        }
        updateSyncUI(status);
      }
    });
  }
}

if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

})();

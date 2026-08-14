/* ================================================
   DPS NADERGUL — DATA
   streamSubjects is UNCHANGED (your existing data).
   Everything below it is new and additive only.
================================================ */

const streamSubjects = {

    MPC:{
        core:["English","Mathematics","Physics","Chemistry"],
        skill:["Web Applications","Yoga","Entrepreneurship"],
        elective:["Informatics Practices","Physical Education","Psychology"]
    },

    BiPC:{
        core:["English","Physics","Chemistry","Biology"],
        skill:["Web Applications","Yoga","Entrepreneurship"],
        elective:["Informatics Practices","Physical Education","Psychology"]
    },

    MBiPC:{
        core:["English","Mathematics","Physics","Chemistry","Biology"],
        skill:["Web Applications","Yoga","Entrepreneurship"],
        elective:["Informatics Practices","Physical Education","Psychology"]
    },

    MEC:{
        core:["English","Mathematics","Economics","Accountancy","Business Studies"],
        skill:["Web Applications","Yoga","Entrepreneurship"],
        elective:["Informatics Practices","Physical Education","Psychology"]
    },

    CEC:{
        core:["English","Economics","Civics","Business Studies"],
        skill:["Web Applications","Yoga","Entrepreneurship"],
        elective:["Informatics Practices","Physical Education","Psychology"]
    }

};

/* ================================================
   RECENTLY ADDED
   Edit this array any time you want to change what
   shows up in the "Recently Added" section on the
   homepage. No other file needs to change.
================================================ */

const recentlyAdded = [
    {
        title: "Integration Worksheet",
        subject: "Mathematics",
        type: "Worksheets",
        date: "Recently Added"
    },
    {
        title: "Current Electricity Notes",
        subject: "Physics",
        type: "Notes",
        date: "Recently Added"
    },
    {
        title: "Electrochemistry Questions",
        subject: "Chemistry",
        type: "Important Questions",
        date: "Recently Added"
    }
];

/* Resource categories — mirrors the buttons on resources.html */
const resourceTypes = [
    "Worksheets",
    "Notes",
    "Textbooks",
    "Assignments",
    "Previous Papers",
    "Important Questions",
    "PPTs",
    "Videos"
];

/* ================================================
   SEARCH INDEX
   Built automatically from streamSubjects + resourceTypes,
   plus the recentlyAdded items. Powers the homepage search.
   No backend, no external library — pure JS, static-site safe.
================================================ */

function buildSearchIndex() {

    let subjectsSet = {};

    Object.keys(streamSubjects).forEach(function (streamKey) {

        let streamData = streamSubjects[streamKey];

        streamData.core.concat(streamData.skill, streamData.elective)
            .forEach(function (subject) {
                subjectsSet[subject] = true;
            });

    });

    let index = [];

    recentlyAdded.forEach(function (item) {
        index.push({
            title: item.title,
            subject: item.subject,
            type: item.type
        });
    });

    Object.keys(subjectsSet).forEach(function (subject) {
        resourceTypes.forEach(function (type) {
            index.push({
                title: subject + " " + type,
                subject: subject,
                type: type
            });
        });
    });

    return index;

}

const SEARCH_INDEX = buildSearchIndex();

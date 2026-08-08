/* =========================================
   GCC BADMINTON COURT
   BOOKING SYSTEM
========================================= */


/* =========================================
   SETTINGS
========================================= */


const RATE = 250;


/*
    GCC has 5 courts
*/

const NUMBER_OF_COURTS = 5;


/*
    Available booking times

    Each slot is exactly 1 hour.
*/

const times = [

    "07:00 AM",
    "08:00 AM",
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
    "08:00 PM",
    "09:00 PM"

];


/*
    Example fully booked dates.

    You can change these later.

    Format:

    YYYY-MM-DD
*/

const fullyBooked = [

    "2026-05-12",
    "2026-05-21",
    "2026-05-28"

];


/*
    Example unavailable times.

    You can change these later.

    These are only demo values.
*/

const unavailableTimes = [

    "08:00 AM",
    "12:00 PM",
    "05:00 PM"

];



/* =========================================
   VARIABLES
========================================= */


let currentMonth = 4;

let currentYear = 2026;


let selectedDate = null;

let selectedTime = null;

let selectedCourt = null;



/* =========================================
   PAGE NAVIGATION
========================================= */


function showPage(pageID) {


    /*
        Hide every page
    */

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active");

        });


    /*
        Show requested page
    */

    document
        .getElementById(pageID)
        .classList.add("active");


    /*
        Scroll back to top
    */

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    /*
        Update information
        depending on the page
    */

    if (pageID === "date") {

        renderCalendar();

    }


    if (pageID === "time") {

        renderTimes();

    }


    if (pageID === "court") {

        renderCourts();

        updateCourtSummary();

    }


    if (pageID === "review") {

        updateReview();

    }


    if (pageID === "payment") {

        updatePayment();

    }

}



/* =========================================
   DATE FORMAT
========================================= */


function formatDate(date) {


    if (!date) {

        return "—";

    }


    return date.toLocaleDateString(

        "en-US",

        {

            month: "long",

            day: "numeric",

            year: "numeric"

        }

    );

}



/* =========================================
   CALENDAR
========================================= */


function renderCalendar() {


    const calendar =
        document.getElementById("calendar");


    calendar.innerHTML = "";


    /*
        Find first day of month
    */

    const firstDay =
        new Date(
            currentYear,
            currentMonth,
            1
        ).getDay();


    /*
        Number of days in month
    */

    const numberOfDays =
        new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();


    /*
        Month title
    */

    document.getElementById(
        "monthTitle"
    ).textContent =

        new Date(
            currentYear,
            currentMonth
        ).toLocaleDateString(

            "en-US",

            {

                month: "long",

                year: "numeric"

            }

        );


    /*
        Empty spaces before
        first day
    */

    for (
        let i = 0;
        i < firstDay;
        i++
    ) {


        const empty =
            document.createElement("div");


        empty.className =
            "day empty";


        calendar.appendChild(empty);

    }



    /*
        Generate days
    */

    for (
        let day = 1;
        day <= numberOfDays;
        day++
    ) {


        const month =
            String(currentMonth + 1)
                .padStart(2, "0");


        const dayNumber =
            String(day)
                .padStart(2, "0");


        const dateKey =

            `${currentYear}-${month}-${dayNumber}`;


        const isFullyBooked =
            fullyBooked.includes(dateKey);


        const dayElement =
            document.createElement("div");


        dayElement.className =
            "day " +
            (
                isFullyBooked
                    ? "fully-booked"
                    : "available"
            );


        dayElement.innerHTML = `

            <div class="day-number">
                ${day}
            </div>

            <div class="availability">

                <span
                    class="dot ${
                        isFullyBooked
                            ? "red-dot"
                            : "green-dot"
                    }">
                </span>

                ${
                    isFullyBooked
                        ? "Full"
                        : "Available"
                }

            </div>

        `;


        /*
            Only available dates
            can be clicked.
        */

        if (!isFullyBooked) {


            dayElement.onclick =
                function () {


                    selectedDate =
                        new Date(
                            currentYear,
                            currentMonth,
                            day
                        );


                    selectedTime = null;


                    showPage("time");

                };

        }


        calendar.appendChild(dayElement);

    }

}



/* =========================================
   CHANGE MONTH
========================================= */


function changeMonth(direction) {


    currentMonth += direction;


    if (currentMonth > 11) {

        currentMonth = 0;

        currentYear++;

    }


    if (currentMonth < 0) {

        currentMonth = 11;

        currentYear--;

    }


    renderCalendar();

}



/* =========================================
   TIME SELECTION
========================================= */


function renderTimes() {


    /*
        Display selected date
    */

    document.getElementById(
        "selectedDateText"
    ).textContent =

        formatDate(selectedDate);


    document.getElementById(
        "summaryDate"
    ).textContent =

        formatDate(selectedDate);



    const timeGrid =
        document.getElementById("timeGrid");


    timeGrid.innerHTML = "";



    /*
        Generate time buttons
    */

    times.forEach(time => {


        const button =
            document.createElement("button");


        button.className =
            "time-slot";


        button.textContent =
            time;


        /*
            Example unavailable times
        */

        if (
            unavailableTimes.includes(time)
        ) {


            button.classList.add(
                "unavailable"
            );


            button.disabled = true;


        }


        else {


            button.onclick =
                function () {


                    /*
                        Remove previous selection
                    */

                    document
                        .querySelectorAll(
                            ".time-slot"
                        )
                        .forEach(slot => {

                            slot.classList
                                .remove("selected");

                        });


                    /*
                        Select current time
                    */

                    button.classList.add(
                        "selected"
                    );


                    selectedTime =
                        time;


                    document.getElementById(
                        "summaryTime"
                    ).textContent = time;

                };

        }


        /*
            Keep selected time selected
        */

        if (
            time === selectedTime
        ) {

            button.classList.add(
                "selected"
            );

        }


        timeGrid.appendChild(button);

    });

}



/* =========================================
   GO TO COURT
========================================= */


function goToCourt() {


    if (!selectedTime) {


        alert(
            "Please choose an available time."
        );


        return;

    }


    showPage("court");

}



/* =========================================
   COURTS
========================================= */


function renderCourts() {


    const courtList =
        document.getElementById(
            "courtList"
        );


    courtList.innerHTML = "";



    /*
        Create 5 courts
    */

    for (
        let i = 1;
        i <= NUMBER_OF_COURTS;
        i++
    ) {


        const court =
            document.createElement("div");


        const courtName =
            `Court ${i}`;


        court.className =
            "court";


        /*
            Highlight selected court
        */

        if (
            selectedCourt === courtName
        ) {

            court.classList.add(
                "selected"
            );

        }


        court.innerHTML = `

            <div>

                <strong>
                    ▣ &nbsp; ${courtName}
                </strong>

                <small>
                    Indoor · Standard
                </small>

            </div>

            <b>
                ₱250
            </b>

        `;


        court.onclick =
            function () {


                selectCourt(
                    court,
                    courtName
                );

            };


        courtList.appendChild(court);

    }

}



/* =========================================
   SELECT COURT
========================================= */


function selectCourt(
    element,
    courtName
) {


    /*
        Remove previous selection
    */

    document
        .querySelectorAll(".court")
        .forEach(court => {

            court.classList
                .remove("selected");

        });


    /*
        Select new court
    */

    element.classList.add(
        "selected"
    );


    selectedCourt =
        courtName;


    updateCourtSummary();

}



/* =========================================
   COURT SUMMARY
========================================= */


function updateCourtSummary() {


    document.getElementById(
        "courtDate"
    ).textContent =

        formatDate(selectedDate);


    document.getElementById(
        "courtTime"
    ).textContent =

        selectedTime || "—";


    document.getElementById(
        "courtSummary"
    ).textContent =

        selectedCourt || "—";


    document.getElementById(
        "summaryCourt"
    ).textContent =

        selectedCourt || "—";

}



/* =========================================
   GO TO REVIEW
========================================= */


function goToReview() {


    if (!selectedCourt) {


        alert(
            "Please choose a court."
        );


        return;

    }


    showPage("review");

}



/* =========================================
   REVIEW
========================================= */


function updateReview() {


    document.getElementById(
        "reviewDate"
    ).textContent =

        formatDate(selectedDate);


    document.getElementById(
        "reviewTime"
    ).textContent =

        selectedTime || "—";


    document.getElementById(
        "reviewCourt"
    ).textContent =

        selectedCourt || "—";


    document.getElementById(
        "reviewTotal"
    ).textContent =

        `₱${RATE}`;

}



/* =========================================
   PAYMENT
========================================= */


function updatePayment() {


    document.getElementById(
        "paymentDate"
    ).textContent =

        formatDate(selectedDate);


    document.getElementById(
        "paymentTime"
    ).textContent =

        selectedTime || "—";


    document.getElementById(
        "paymentCourt"
    ).textContent =

        selectedCourt || "—";

}



/* =========================================
   COMPLETE BOOKING
========================================= */


function completeBooking() {


    const customerName =
        document.getElementById(
            "customerName"
        ).value.trim();



    /*
        Make sure customer
        entered their name.
    */

    if (!customerName) {


        alert(
            "Please enter your full name."
        );


        return;

    }



    /*
        Generate random
        booking number.
    */

    const bookingNumber =

        Math.floor(
            100000 +
            Math.random() * 900000
        );



    document.getElementById(
        "bookingNumber"
    ).textContent =

        bookingNumber;



    /*
        Confirmation details
    */

    document.getElementById(
        "confirmDate"
    ).textContent =

        formatDate(selectedDate);


    document.getElementById(
        "confirmTime"
    ).textContent =

        selectedTime;


    document.getElementById(
        "confirmCourt"
    ).textContent =

        selectedCourt;



    /*
        Show confirmation
    */

    showPage("confirmation");

}



/* =========================================
   INITIALIZE
========================================= */


renderCalendar();
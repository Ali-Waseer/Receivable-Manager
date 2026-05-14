
function defaultGridFilterForNoFutureAlerts(getgridFiltercout) {
    function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day} 00:00:00`;
}
const currentDate = new Date();

    let defualtFilter = {
        Default: null,
        // "Never had Followup":
        // {
        //     "Last_Follow_Up_Date": {
        //         "dateTo": null,
        //         "dateFrom": null,
        //         "filterType": "date",
        //         "type": "blank"
        //     },
        //     "RM_Name": {
        //         "values": [
        //             "Alam",
        //             "Anup Chaturvedi"
        //         ],
        //         "filterType": "set"

        //     }
        // },
        "No Future Alert": {

            "Last_Follow_Up_Date": {
                "dateTo": null,
                "dateFrom": formatDate(currentDate),
                "filterType": "date",
                "type": "lessThan"
            }
        }


        // setFilter: {
        //   assignmentWithinOneHour: {
        //     values: ["Yes"],
        //     filterType: "set",
        //   },
        // },
        // mulitsetFilter: {
        //   enquiryType: {
        //     values: ["Normal Enquiry"],
        //     filterType: "set",
        //   },
        //   assignmentWithinOneHour: {
        //     values: ["Yes"],
        //     filterType: "set",
        //   },
        // },

        // mixedset: {
        //   conversationStatus: {
        //     filterType: "text",
        //     type: "contains",
        //     filter: "hot",
        //   },
        //   enquiryType: {
        //     values: ["Normal Enquiry"],
        //     filterType: "set",
        //   },
        // },
    };
    var index = 0;
    for (const [key, value] of Object.entries(defualtFilter)) {
        index++;
        const filterdiv = document.createElement("div");
        filterdiv.classList.add("filterdiv");
        const filterButton = document.createElement("button");
        filterButton.classList.add(
            "btn",
            "btn-primary",
            "p-2",

            "btn_filter"
        );
        filterButton.innerText = key;

        const badge = document.createElement("span");
        badge.classList.add("badge", "badge-warning");
        badge.innerText = getgridFiltercout(value);
        // filterButton.appendChild(badge);
        filterButton.id = "filterButton" + index;
        filterButton.addEventListener("click", () => {
            const model = window.gridApi.getFilterModel();
            console.log(model);
            window.gridApi.setFilterModel(value);
        });

        filterdiv.appendChild(badge);
        filterdiv.appendChild(filterButton);
        window.dom_btn_filter_group.appendChild(filterdiv);
    }
}

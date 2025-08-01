// Define the HTML structure with placeholders
let companydetails = `
  <div style="width: 100%;height:100px;  max-height:700px; overflow: auto;margin:0px" class="container my-5 container_viewcm">
  <button id="actionButton" class="btn btn-primary  my-3 px-4" style="float:right" onclick="addRow()">X</button>
  
  <table class="table table-bordered table-striped" style="width: 100%;overflow-y: auto;">
      <tbody>
        <tr>
          <th>Company Id</th>
          <td>{{companyId}}</td>
          <th>Company Name</th>
          <td>{{companyName}}</td>
        </tr>
        <tr>
          <th>Inquiry No.</th>
          <td>{{inquiryNo}}</td>
          <th>Parent Company</th>
          <td>{{parentCompany}}</td>
        </tr>
        <tr>
          <th>State</th>
          <td>{{state}}</td>
          <th>Formation Type</th>
          <td>{{formationType}}</td>
        </tr>
        <tr>
          <th>Freezone Name</th>
          <td>{{freezoneName}}</td>
          <th>Legal Type</th>
          <td>{{legalType}}</td>
        </tr>
        <tr>
          <th>Client Type</th>
          <td>{{clientType}}</td>
          <th>UAE National / Service Agent Name</th>
          <td>{{serviceAgentName}}</td>
        </tr>
        <tr>
          <th>License No.</th>
          <td>{{licenseNo}}</td>
          <th>License Type</th>
          <td>{{licenseType}}</td>
        </tr>
        <tr>
          <th>License Issue Date</th>
          <td>{{licenseIssueDate}}</td>
          <th>License Expiry Date</th>
          <td>{{licenseExpiryDate}}</td>
        </tr>
        <tr>
          <th>Company Status</th>
          <td>{{companyStatus}}</td>
          <th>Active Status</th>
          <td>{{activeStatus}}</td>
        </tr>
        <tr>
          <th>Contacted By</th>
          <td>{{contactedBy}}</td>
          <th>Entity Classification</th>
          <td>{{entityClassification}}</td>
        </tr>
        <tr>
          <th>Joining Date</th>
          <td>{{joiningDate}}</td>
          <th>Lead Source</th>
          <td>{{leadSource}}</td>
        </tr>
        <tr>
          <th>CM / CM Tax Name</th>
          <td>{{cmTaxName}}</td>
          <th>Activity Name</th>
          <td>{{activityName}}</td>
        </tr>
        <tr>
          <th>Consultant Name</th>
          <td>{{consultantName}}</td>
          <th>Company Email / Contact No / Address</th>
          <td>{{companyEmail}}<br>{{contactNumber}}<br>{{companyAddress}}</td>
        </tr>
        <tr>
          <th>Remarks</th>
          <td colspan="3">{{remarks}}</td>
        </tr>
        <tr>
          <th>Scope Of Work</th>
          <td colspan="3">{{scopeOfWork}}</td>
        </tr>
        <tr>
          <th>Company Activities</th>
          <td colspan="3">{{companyActivities}}</td>
        </tr>
      </tbody>
    </table>
  </div>`;

// Define the custom element
class ViewCompanyDetails extends HTMLElement {
  constructor() {
    super();
  }

  // When the element is attached to the DOM
  connectedCallback() {
    // Pass parameters as attributes when creating the custom element
    const companyId = this.getAttribute("company-id") || "Not Available";
    const companyName = this.getAttribute("company-name") || "Not Available";
    const inquiryNo = this.getAttribute("inquiry-no") || "Not Available";
    const parentCompany =
      this.getAttribute("parent-company") || "Not Available";
    const state = this.getAttribute("state") || "Not Available";
    const formationType =
      this.getAttribute("formation-type") || "Not Available";
    const freezoneName = this.getAttribute("freezone-name") || "Not Available";
    const legalType = this.getAttribute("legal-type") || "Not Available";
    const clientType = this.getAttribute("client-type") || "Not Available";
    const serviceAgentName =
      this.getAttribute("service-agent-name") || "Not Available";
    const licenseNo = this.getAttribute("license-no") || "Not Available";
    const licenseType = this.getAttribute("license-type") || "Not Available";
    const licenseIssueDate =
      this.getAttribute("license-issue-date") || "Not Available";
    const licenseExpiryDate =
      this.getAttribute("license-expiry-date") || "Not Available";
    const companyStatus =
      this.getAttribute("company-status") || "Not Available";
    const activeStatus = this.getAttribute("active-status") || "Not Available";
    const contactedBy = this.getAttribute("contacted-by") || "Not Available";
    const entityClassification =
      this.getAttribute("entity-classification") || "Not Available";
    const joiningDate = this.getAttribute("joining-date") || "Not Available";
    const leadSource = this.getAttribute("lead-source") || "Not Available";
    const cmTaxName = this.getAttribute("cm-tax-name") || "Not Available";
    const activityName = this.getAttribute("activity-name") || "Not Available";
    const consultantName =
      this.getAttribute("consultant-name") || "Not Available";
    const companyEmail = this.getAttribute("company-email") || "Not Available";
    const contactNumber =
      this.getAttribute("contact-number") || "Not Available";
    const companyAddress =
      this.getAttribute("company-address") || "Not Available";
    const remarks = this.getAttribute("remarks") || "Not Available";
    const scopeOfWork = this.getAttribute("scope-of-work") || "Not Available";
    const companyActivities =
      this.getAttribute("company-activities") || "Not Available";
    var urltab = this.getAttribute("urltab") ?? "MY-COMPANIES";

    // Replace the placeholders with the values
    const companyDetailsHTML = companydetails
      .replace("{{companyId}}", companyId)
      .replace("{{companyName}}", companyName)
      .replace("{{inquiryNo}}", inquiryNo)
      .replace("{{parentCompany}}", parentCompany)
      .replace("{{state}}", state)
      .replace("{{formationType}}", formationType)
      .replace("{{freezoneName}}", freezoneName)
      .replace("{{legalType}}", legalType)
      .replace("{{clientType}}", clientType)
      .replace("{{serviceAgentName}}", serviceAgentName)
      .replace("{{licenseNo}}", licenseNo)
      .replace("{{licenseType}}", licenseType)
      .replace("{{licenseIssueDate}}", licenseIssueDate)
      .replace("{{licenseExpiryDate}}", licenseExpiryDate)
      .replace("{{companyStatus}}", companyStatus)
      .replace("{{activeStatus}}", activeStatus)
      .replace("{{contactedBy}}", contactedBy)
      .replace("{{entityClassification}}", entityClassification)
      .replace("{{joiningDate}}", joiningDate)
      .replace("{{leadSource}}", leadSource)
      .replace("{{cmTaxName}}", cmTaxName)
      .replace("{{activityName}}", activityName)
      .replace("{{consultantName}}", consultantName)
      .replace("{{companyEmail}}", companyEmail)
      .replace("{{contactNumber}}", contactNumber)
      .replace("{{companyAddress}}", companyAddress)
      .replace("{{remarks}}", remarks)
      .replace("{{scopeOfWork}}", scopeOfWork)
      .replace("{{companyActivities}}", companyActivities);

    this.innerHTML = companyDetailsHTML;
    // Add an event listener to the button for custom actions
    const actionButton = this.querySelector("#actionButton");
    actionButton.addEventListener("click", () => {
      urltab = window.maintab;
      // alert("Action button clicked!");
      createAndNavigateLinkFromIframe({
        pagename: "",
        maintab: "",
        secondnavbar: "",
        subtab: "",
        Enquiry_ID: "",
        url: `${window.mainurl}#Page:Client_Manager_SH?tab=${urltab}`,
      });
    });

    // Set the innerHTML with replaced values
  }
}

customElements.define("view-company-details", ViewCompanyDetails);

class ViewCompanyReport {
  constructor(cmaggrid) {
    this.cmaggrid = cmaggrid;
    this.el = document.querySelector("loading-spinner");
    this.el.show();
    document.getElementById("gridwrapper").style.display = "none";
    document.querySelector("body > div.container").classList.remove("pt-4");
  }
  async loadPage(companyid) {
    const container = document.createElement("div");
    const viewCompanyDetails = document.createElement("view-company-details");
    let params = {
      pageno: 1,
      perpagecount: 1,
      searchText: "",
      companyid: companyid,
    };
    let data = await this.cmaggrid.CMApi.getMyCompanies(params);
    let rowdata = this.cmaggrid.mcmDao.converttoViewcompany(data.data);
    if (rowdata.length > 0) {
      let lastRecord = rowdata[rowdata.length - 1];

      viewCompanyDetails.setAttribute(
        "company-id",
        lastRecord.Company_ID || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "company-name",
        lastRecord.Company_Name || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "inquiry-no",
        lastRecord.Inquiry_No || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "parent-company",
        lastRecord.FC_Group_Company || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "state",
        lastRecord.State_Name || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "formation-type",
        lastRecord.Formation_Type || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "license-expiry-date",
        lastRecord.License_Expiry_Date || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "company-status",
        lastRecord.Company_Status || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "contacted-by",
        lastRecord.Contacted_By || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "joining-date",
        lastRecord.Joining_Date || "Not Available"
      );

      // Fields that are missing in lastRecord but still need to be set
      viewCompanyDetails.setAttribute(
        "freezone-name",
        lastRecord.W_Freezone_Name_Offshore_Name_PRO_Services_Name ||
          "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "legal-type",
        lastRecord.W_Legal_Type || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "client-type",
        lastRecord.Client_Type || "Not Available"
      );
      viewCompanyDetails.setAttribute("service-agent-name", "Not Available"); // No matching field found
      viewCompanyDetails.setAttribute(
        "license-no",
        lastRecord.License_Number || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "license-type",
        lastRecord.W_License_Type || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "license-issue-date",
        lastRecord.License_Issued_Date || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "active-status",
        lastRecord.Status || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "entity-classification",
        lastRecord.Entity_Classification || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "lead-source",
        lastRecord.Lead_Source || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "cm-tax-name",
        lastRecord.Client_Manager_Tax || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "activity-name",
        lastRecord.W_Activity_Group || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "consultant-name",
        lastRecord.Sales_Person_Client_Manager_Client_Manager_Tax
      ); // No matching field found
      viewCompanyDetails.setAttribute(
        "company-email",
        lastRecord.Email || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "contact-number",
        lastRecord.Phone || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "company-address",
        lastRecord.Address || "Not Available"
      );
      viewCompanyDetails.setAttribute(
        "remarks",
        lastRecord.Remarks || "Not Available"
      );
      viewCompanyDetails.setAttribute("scope-of-work", "Not Available"); // No matching field found
      viewCompanyDetails.setAttribute(
        "company-activities",
        lastRecord.Activity_Group || "Not Available"
      );
    }

    // Set attributes dynamically

    viewCompanyDetails.setAttribute("urltab", "MY-COMPANIES");
    container.appendChild(viewCompanyDetails);

    document.getElementById("shreport").innerHTML = container.innerHTML;

    this.el.hide();
  }
}

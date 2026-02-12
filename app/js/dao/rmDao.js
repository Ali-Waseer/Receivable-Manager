class rmDao {
  converttoGrdiData(data) {
    // Add null check for data
    if (!data || !Array.isArray(data)) {
      console.warn("Invalid data received in converttoGrdiData:", data);
      return [];
    }

    let gridData = [];
    data.forEach((response, index) => {
      try {
        let gridRow = {
          serialNumber: index + 1,
          id: response?.id || "N/A",
          Inquiry_Id: response?.Inquiry_No?.name || "N/A",
          Company_ID: response?.Company_Id || "N/A",
          //Company_Name: response?.Company?.name || "N/A",
          Parent_Company: response?.FC_Group_Company?.name || "N/A",
          Company_Name: response?.Account_Name || "N/A",
          Company_Category: response?.Company_Category || "N/A",
          Company_Type: response?.Company_Type || "N/A",
          Reccuring: response?.Client_Type || "N/A",
          State_Name: response?.State || "N/A",
          Formation_Type: response?.Formation_Type?.name || "N/A",
          Legal_Type: response?.W_Legal_Type || "N/A",
          Consultant_Name: response?.Sales_Person_Client_Manager_Client_Manager_Tax?.name || "N/A",
          Client_Manager_Name: response["Client_Manager.first_name"]+" "+response["Client_Manager.last_name"] || "N/A",
          Client_Manager_Tax: response["Client_Manager_Tax.first_name"]+" "+response["Client_Manager_Tax.last_name"] || "N/A",
          Projection_Status: response?.Projection_Status === true ? "Yes" : "No",
          Lisence_Issue_Date: response?.License_Issued_Date || "N/A",
          License_Expiry_Date: response?.License_Exp_Date || "N/A",
          Company_Status: response?.Company_Status || "N/A",
          Contacted_By: response?.Contacted_By || "N/A",
          Company_Age: response?.Company_Age || "N/A",
          Sponsor_Name: response?.Sponsor_Name || "N/A",
          Created_Date: response?.Company_Creation_Date || "N/A",
          Joining_Date: response?.Joining_Date || "N/A",
          Last_Modified_Date_By: response?.Modified_By?.name || "N/A",
          Referral_Source_Name: response?.Referral_Source_Name || "N/A",
          Lead_Source: response?.Select_Lead_Source?.name || "N/A",
          Service_Type: response?.Service_Type?.name || "N/A",
          CP_Referral: response?.Commercial_Partner_Referral?.name || "No Data",
          CP_Referral_Owner: response?.Commercial_Partners_Referral_Owner?.name || "No Data",
          CP: response?.Commercial_Partner || "No Data",
          Referral_Source: response?.Referral_Source || "No Data",
          Last_Follow_Up_Date: response?.Last_Follow_Up_On?.split("T")[0] || "N/A", // Field for "Last Follow Up Date"
          Last_Followup: response?.Last_Follow_Up || "N/A", // Field for "Last Follow Up"
      
        };
        gridData.push(gridRow);
      } catch (error) {
        console.error("Error processing row:", error, response);
      }
    });

    return gridData;
  }

  converttoViewcompany(data) {
    let gridData = [];
    console.log(data);
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1, // Example index, assumes index is available to increment serial number

        Inquiry_Id: response.Inquiry_No, // Field for "Actions"
        Company_ID: response.Company_Id, // Field for "Company Id"
        Parent_Company: response.Parent_Company || "N/A", // Field for "Parent Company"
        Company_Name: response.Account_Name || "N/A", // Field for "Company Name"
        Company_Category: response.Company_Category || "N/A", // Field for "Company Category"
        Company_Type_Transaction: response.Company_Type || "N/A", // Field for "Company Type/Transaction"
        OverlapCompany: response.Flying_Colour_Group_Company || "No", // Field for "Overlap"
        State_Name: response.State || "N/A", // Field for "State"
        Formation_Type: response.Formation_Type.name || "N/A", // Field for "Formation Type"
        Inquiry_No: response.Inquiry_No.name || "N/A", // Field for "Inquiry No."
        Client_Manager_Name: response.Client_Manager.name || "N/A", // Field for "Client Manager/Sales Person"
        Last_Followup: response.Last_Follow_Up || "N/A", // Field for "Last Follow Up"
        License_Expiry_Date: response.License_Exp_Date || "N/A", // Field for "License Issue/Expiry Date"
        Company_Status: response.Company_Status || "N/A", // Field for "Cmp Status"
        Contacted_By: response.Contacted_By || "N/A", // Field for "Contacted By"
        Company_Age: response.Company_Age || "N/A", // Field for "Company Age"
        Sponsor_Name: response.Sponsor_Name || "N/A", // Field for "Sponsor Name"
        Created_Date: response.Created_Date || "N/A", // Field for "Created Date"
        Joining_Date: response.Joining_Date || "N/A", // Field for "Joined Date"
        Last_Modified_Date_By: response.Last_Modified_Date_By || "N/A", // Field for "Last Modified By/Date"
        Referral_Source_Name: response.Referral_Source_Name || "N/A", // Field for "Referral Source"
        W_Legal_Type: response.W_Legal_Type || "N/A", // Field for "Legal Type"
        Client_Type: response.Client_Type || "N/A", // Field for "Client Type"
        License_Number: response.License_Number || "N/A", // Field for "License Number"
        License_Issue_Date: response.License_Issue_Date || "N/A", // Field for "License Issue Date"
        W_License_Type: response.W_License_Type || "N/A", // Field for "License Type"
        Status: response.Status || "N/A", // Field for "Status"
        Entity_Classification: response.Entity_Classification || "N/A", // Field for "Entity Classification"
        Lead_Source: response.Lead_Source.name || "N/A", // Field for "Lead Source"
        Client_Manager_Tax: response.Client_Manager_Tax.name || "N/A", // Field for "Client Manager Tax"
        W_Activity_Group: response.W_Activity_Group || "N/A", // Field for "Activity Group"
        Email: response.Email || "N/A", // Field for "Email"
        Phone: response.Phone || "N/A", // Field for "Phone"
        Address: response.Address || "N/A", // Field for "Address"
        Remarks: response.Remarks || "N/A", // Field for "Remarks"
        Activity_Group: response.Activity_Group || "N/A", // Field for "Activity Group"
        Sales_Person_Client_Manager_Client_Manager_Tax:
          response.Sales_Person_Client_Manager_Client_Manager_Tax.name || "N/A", // Field for "Sales Person/Client Manager/Client Manager Tax"

        W_Freezone_Name_Offshore_Name_PRO_Services_Name:
          response.W_Freezone_Name_Offshore_Name_PRO_Services_Name || "N/A", // Field for "Freezone Name/Offshore Name/PRO Services Name"
        FC_Group_Company: response.FC_Group_Company?.name || "N/A", // Field for "FC Group Company"
        License_Issued_Date: response.License_Issued_Date || "N/A", // Field for "License Issued Date"
        CP_Referral: response.Commercial_Partner_Referral?.name || "No Data",
        CP_Referral_Owner: response.Commercial_Partners_Referral_Owner?.name || "No Data",
        CP: response.Commercial_Partner || "No Data",
      };
      gridData.push(gridRow);
    });

    return gridData;
  }

  converttoFollowupGrdiData(data) {
    let gridData = [];
    data.forEach((response, index) => {
      let gridRow = {
        
        serialNumber: index + 1, // Auto-incremented serial number
 Company_Name: response.Company?.name || "N/A", // Company Name
        Employee_Name: response["Owner.first_name"] + " " + response["Owner.last_name"],

        Company_ID: response.Company_Id || "N/A", // Company Id
        Due_Date: response.Due_Date ? formatDateString(response.Due_Date) : "N/A",
        Followup_Date: response.Created_Time ? formatDateString(response.Created_Time) : "N/A", // Last modified time

        Followup_Type: Array.isArray(response.Follow_Up_Type)
          ? response.Follow_Up_Type.join(", ")
          : response.Follow_Up_Type || "N/A", // Followup Type as comma-separated string
        Follow_Up: response.Follow_Up || "N/A", // Follow up
        Followup_Status: response.Status || "N/A", // Followup Status
      //  Created_By: response.Created_By?.name || "N/A", // Created By (User Name)
        Created_By_UserType: response["Owner.profile.name"] || "N/A", // Created By User Type (Email)
        Created_By : response["Created_By.first_name"]?response["Created_By.first_name"]+" "+response["Created_By.last_name"] : "N/A",

        Modified_By : response["Modified_By.first_name"]? response["Modified_By.first_name"]+" "+response["Modified_By.last_name"] : "N/A",


        Comments: response.Comments || "N/A", // Comments
        dueDateOnly: response.Due_Date ? formatDateString(response.Due_Date).split(" ")[0] : "N/A",
        id : response.id,
        owner : response.Owner.id,
        owner_email: response["Owner.email"] || "N/A",
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
  converttoDocumentGriddata(data) {
    let gridData = [];
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1, // Auto-incremented serial number

        Company_ID: response.Companies || "N/A", // Company Id
        Company_Name: response.Companies || "N/A", // Company Id
        docType: response.Document_Type || "N/A",
        url: response.Url1 || "N/A",
        particular: response.particular || "N/A",
        expiryDate: response.expiryDate || "N/A",
        docCategory: response.Document_Categories || "N/A",
        uploadedByDate: response.Created_At || "N/A",
        updatedByName: response.Created_By || "N/A",
        receiptAmount: response.Receipt_Amount || 0,
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
  converttosubleadGriddata(data) {
    let gridData = [];
    data.forEach((item, index) => {
      let gridRow = {
        serialNumber: index + 1, // Auto-incremented serial number
        action: "", // Action will be handled by cellRenderer
        Company_ID: item.Company_ID || "",
        companyIdName: `${item.Company_ID || "N/A"} / ${
          item.Company_Name || "N/A"
        }`, // Combine Company Id and Name
        subLeadId: item.sub_lead_id || "N/A",
        cpNumber: item.CP_Number || "N/A",
        services: item.Services || "N/A",
        serviceDetails: item.Service_Details || "N/A",
        lastFollowup: item.Last_Followup || "N/A",
        subLeadStatus: item.sublead_Status || "N/A",
        NOF_Status: item.NOF_Status || "N/A",
        NOF_Id: item.NOF_Id || "N/A",
        subLeadSource: item.Sub_Lead_Source || "N/A",
        createdByDate: `${item.Created_By.name || "N/A"} / ${
          item.Created_Time || "N/A"
        }`, // Combine Created By and Created Date
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
  converttoNofGriddata(datas) {
    let gridData = [];
    datas.forEach((data, index) => {
      let gridRow = {
        serialNumber: index + 1, // Auto-incremented serial number
        action: "", // Action will be handled by cellRenderer
        companyId: data.companyId || "N/A", // Company ID
        clientName: data.clientName || "N/A", // Company Display Name
        nofTitle: data.nofTitle || "N/A", // NOF Title
        formationType: data.formationType || "N/A", // Formation Type
        nofPriority: "", // Placeholder for NOF Priority
        nofStatus: data.nofStatus || "N/A", // NOF Status
        nofCreatedDate: data.nofCreatedDate || "N/A", // NOF Created Date
        nofApprovalDate: data.nofApprovalDate || "N/A", // NOF Approval Date
        createdBy: data.createdBy || "N/A", // Created By
        documentType: data.documentType || "N/A", // Document Type
        viewDocument: data.viewDocument || "N/A", // View Document URL
        remarks: data.remarks || "N/A", // Remarks
        NOF_Id: data.NOF_Id || "", // NOF_Id
      };

      gridData.push(gridRow);
    });

    return gridData;
  }

  converttocompanyDeclinelistGriddata(data) {
    let gridData = [];
    if (data.data) {
      data.data.forEach((response, index) => {
        let gridRow = {
          serialNumber: index + 1, // Auto-incremented serial number

          Company_number: response.Company_Id1 || "N/A", // Company Id
          Company_ID: response.Company_Name?.id || "N/A", // Company Id
          companyName: response.Company_Name?.name || "N/A", // Company Id
          declineRequestDate: response.Document_Type || "N/A",
          declineReason: response.Decline_Blacklist_Reason?.name || "N/A",
          declineStatus: response.Decline_Blacklist_Reason?.name || "N/A",
          requestedBy: response?.Created_By?.name || "N/A",
        };
        gridData.push(gridRow);
      });
    }

    return gridData;
  }
  converttoshareDetailsGriddata(data) {
    let gridData = [];
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1, // Auto-incremented serial number
        Company_ID: response.Company.id || "N/A", // Company Id
        // Company_ID_id: response.Company?.id || "N/A", // Company Id
        shareholderType: response.Type || "N/A", // Shareholder / Corporate / Sponsor
        Partner_ID: response.Partner_Id || "N/A", // Partner Id
        partnerCorporateName:
          response.Partner_Name_Corporate_Name?.name || "N/A", // Partner / Corporate Name
        roleInLicense: response.Role_in_License || "N/A", // Role In License
        additionalRole: response.Additional_Role.join(", ") || "N/A", // Additional Role
        totalShare: response.No_of_Share || 0, // Total Share
        clientEmail: response.Email || "N/A", // Client Email
        clientMobile: response.Phone || "N/A", // Client Mobile No
        nationality: response.Nationality || "N/A", // Nationality
        uaeResident: response.UAE_Resident || "N/A", // UAE Resident
        emiratesIdExpiry: response.Emirates_Id_Expiry_Date || "N/A", // Emirates Id / Emirates Expiry Date
        dob: response.DOB || "N/A", // DOB
        gender: response.Gender || "N/A", // Gender
        excludeSA: response.Exclude_SA || "N/A", // Exclude SA
        difcClient: response.DIFC_Client || "N/A", // DIFC Client
        corporateType: response.Company_Type || "N/A", // Corporate Type
        corporateLicenseNumber: response.Registration_License_Number || "N/A", // Corporate License Number
        corporateIncorporationCountry: response.Residing_Incorporation || "N/A", // Corporate Incorporation Country
        createdDate: response.Created_Time || "N/A", // Created Date
        passportNo: response.Passport_No || "N/A", // Passport No
        passportIssueDate: response.Passport_Issue_Date || "N/A", // Passport Issue Date
        passportExpiryDate: response.Passport_Expiry_Date || "N/A", // Passport Expiry Date
        authorizationEmailLetter: response.Authorization_Email_Letter || "N/A", // Authorization Email Letter
        fatherName: response.Father_Name || "N/A", // Father Name
        spouseName: response.Spouse_Name || "N/A", // Spouse Name
        pocPrimary: response.POC_Primary || "N/A", // POC Primary
        clientRemarks: response.Remarks || "N/A", // Client Remarks
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
}

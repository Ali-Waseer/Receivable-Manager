class mcmDao {
  converttoGrdiData(data) {
    let gridData = [];
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1, // Example index, assumes index is available to increment serial number

        Inquiry_Id: response.Inquiry_No.id, // Field for "Actions"
        Company_ID: response.Company_Id, // Field for "Company Id"
        Parent_Company: response.Parent_Company || "N/A", // Field for "Parent Company"
        Company_Name: response.Account_Name || "N/A", // Field for "Company Name"
        Company_Category: response.Company_Category || "N/A", // Field for "Company Category"
        Company_Type_Transaction: response.Company_Type || "N/A", // Field for "Company Type/Transaction"
        OverlapCompany: response.Flying_Colour_Group_Company || "No", // Field for "Overlap"
        Projection_Status: response.Status || "N/A", // Field for "Projection Status"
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
      };
      gridData.push(gridRow);
    });

    return gridData;
  }

  converttoViewcompany(data) {
    let gridData = [];
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1, // Example index, assumes index is available to increment serial number

        Inquiry_Id: response.Inquiry_No.id, // Field for "Actions"
        Company_ID: response.Company_Id, // Field for "Company Id"
        Parent_Company: response.Parent_Company || "N/A", // Field for "Parent Company"
        Company_Name: response.Account_Name || "N/A", // Field for "Company Name"
        Company_Category: response.Company_Category || "N/A", // Field for "Company Category"
        Company_Type_Transaction: response.Company_Type || "N/A", // Field for "Company Type/Transaction"
        OverlapCompany: response.Flying_Colour_Group_Company || "No", // Field for "Overlap"
        Projection_Status: response.Status || "N/A", // Field for "Projection Status"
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
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
}

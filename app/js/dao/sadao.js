class msaDao {
  converttoGrdiData(data) {
    let gridData = [];
    data.forEach((apiData, index) => {
      let gridRow = {
        serialNumber: index + 1,

        enquiryId: apiData.Enquiry_Id,
        leadCaption: apiData.Lead_Caption
          ? apiData.Lead_Caption.name || "N/A"
          : "N/A",
        conversationStatus: apiData.Stage,
        complianceStatus: apiData.Compliance_Status,
        complianceOfficerRemarks: apiData.Compliance_Comments,
        clientName: `${apiData.First_Name || ""} ${apiData.Last_Name || ""}`,
        clientEmail: apiData.Email,
        clientMobileNo: apiData.Contact_Number,
        underFollowup: apiData.IsFollowUp ? "Yes" : "No",
        lastFollowUp: apiData.Last_Follow_Up,
        leadDate: apiData.Lead_Date,
        assignedDate: apiData.Assigned_At || "N/A",
        reassignedDate: apiData.Reassigned_At || "N/A",
        callNotConnectedStatus: apiData.Call_Not_Connected_Status,
        assignmentWithinOneHour: apiData.Assignment_within_1_Hr,
        leadAcceptedDate: apiData.Accepted_Date || "N/A",
        enquirySource: apiData.Enquiry_Source,
        receptionStatus: "N/A", // Assuming this is static or needs to be derived
        consultationName: apiData.Assign_To
          ? apiData.Assign_To.name || "N/A"
          : "N/A",
        createdBy: apiData.Created_By.name || "N/A",
        leadRegenerationCount: apiData.Lead_Generation,
        isCompanyCreated: apiData.Company_Created,
        groupCompanyName: apiData.FC_Group_Company.name || "N/A",
        referralType: apiData.Referral_Source || "N/A",
        enquiryType: apiData.Enquiry_Type || "N/A",
        callNotConnectedCount: apiData.Call_Not_Connected_Status || "0",
      };
      gridData.push(gridRow);
    });

    return gridData;
  }
}

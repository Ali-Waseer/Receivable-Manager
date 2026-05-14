class rmDao {
   parseAgDate(dateStr) {   
    if (!dateStr) return null;   
    const datePart = String(dateStr).trim().split(" ")[0]; 
    // "2026-04-01"  
     const ts = new Date(datePart).getTime();   return isNaN(ts) ? null : ts; 
    }

  converttoGrdiData(data) {
    // Add null check for data
    if (!data || !Array.isArray(data)) {
      console.warn("Invalid data received in converttoGrdiData:", data);
      return [];
    }
// ✅ Parse AG Grid date "2026-04-01 00:00:00" → date only 
    let gridData = [];
    data.forEach((response, index) => {
      try {
        let gridRow = {
          serialNumber: index + 1,
          id: response?.id || "N/A",
          Inquiry_Id: response?.Inquiry_No?.name || "N/A",
          Company_ID: response?.Company_Id || "N/A",
          Parent_Company: response?.FC_Group_Company?.name || "N/A",
          Company_Name: response?.Account_Name || "N/A",
          Company_Category: response?.Company_Category || "N/A",
          Company_Type: response?.Company_Type || "N/A",
          Reccuring: response?.Client_Type || "N/A",
          State_Name: response?.State || "N/A",
          Formation_Type: response?.Formation_Type?.name || "N/A",
          Legal_Type: response?.W_Legal_Type || "N/A",
          Consultant_Name: response?.Sales_Person_Client_Manager_Client_Manager_Tax?.name || "N/A",
          Client_Manager_Name: `${response["Client_Manager.first_name"] || ""} ${response["Client_Manager.last_name"] || ""}`.trim() || "N/A",
          Client_Manager_Tax: `${response["Client_Manager_Tax.first_name"] || ""} ${response["Client_Manager_Tax.last_name"] || ""}`.trim() || "N/A",
          RM_Name: response?.Receivable_Manager?.name || "N/A",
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
          Lead_Source: response?.Select_Lead_Source || "N/A",
          Service_Type: response?.Service_Type || "N/A",
          Last_Follow_Up_Date: this.parseAgDate(response?.Follow_Up_Receivable_Manager_Date) || "N/A",
          Last_Followup: response?.Last_Follow_Up || "N/A",
          CP_Referral: response?.Commercial_Partner_Referral?.name || "No Data",
          CP_Referral_Owner: response?.Commercial_Partners_Referral_Owner?.name || "No Data",
          CP: response?.Commercial_Partner || "No Data",
          Referral_Source: response?.Referral_Classification || "No Data",
        };
        gridData.push(gridRow);
      } catch (error) {
        console.error("Error processing row:", error, response);
      }
    });

    return gridData;
  }

//   convertToProjectionData(data) {
//   // Add null check for data
//   if (!data || !Array.isArray(data)) {
//     console.warn("Invalid data received in convertToProjectionData:", data);
//     return [];
//   }

//   let gridData = [];
//   data.forEach((response, index) => {
//     try {
//       // Parse Projection_Date to extract components if needed
//       let projectionDate = null;
//       let projectionDay = response?.Projection_Day || "N/A";
//       let projectionMonth = response?.Projection_Month || "N/A";
//       let projectionYear = response?.Projection_Year || "N/A";
      
//       if (response?.Projection_Date) {
//         try {
//           projectionDate = new Date(response.Projection_Date);
//         } catch (e) {
//           console.warn("Error parsing Projection_Date:", response.Projection_Date);
//         }
//       }

//       let gridRow = {
//         // Standard fields matching converttoGrdiData structure
//         serialNumber: index + 1,
//         id: response?.ID || "N/A",
        
//         // Company Information
//         Company_ID: response?.Company_Id || response?.Company?.ID || "N/A",
//         Company_Name: response?.Company?.display_value || response?.Company_Name || "N/A",
//         Parent_Company: response?.Parent_Company || "N/A",
        
//         // Projection specific fields
//         Projection_ID: response?.ID || "N/A",
//         Projection_Status: response?.Projection_Status || "N/A",
//         Projection_Date: response?.Projection_Date || "N/A",
//         Projection_Day: projectionDay,
//         Projection_Month: projectionMonth,
//         Projection_Year: projectionYear,
        
//         // Amount fields
//         Service_Amount: response?.Service_Amount || "0.00",
//         Paid_Amount: response?.Paid_Amount || "0.00",
//         Discount_Amount: response?.Discount_Amount || "",
//         Paid_Discount_Amount: response?.Paid_Discount_Amount || "0.00",
        
//         // Service Information
//         Service_Type: response?.Service_Type?.Service_Name || response?.Service_Type || "N/A",
//         Recurring_Type: response?.Recurring_Type || "N/A",
//         Recurring_Period: response?.Recurring_Period || "N/A",
        
//         // Team Members
//         RM_Name: response?.Receivable_Manager || "N/A", // Mapping CM_Name to RM_Name
//         CM_Tax_Name: response?.CM_Tax_Name || "N/A",
//         Consultant_Name: response?.CM_Name || "N/A", // Using CM_Name as Consultant
        
//         // Client Manager fields (matching converttoGrdiData)
//         Client_Manager_Name: response?.CM_Name || "N/A",
//         Client_Manager_Tax: response?.CM_Tax_Name || "N/A",
        
//         // Date fields
//         Created_Date: response?.Created_Time || "N/A",
//         Last_Modified_Date: response?.Modified_Time || "N/A",
//         Last_Modified_By: response?.Last_Modified_By || "N/A",
        
//         // Created/Modified By
//         Created_By: response?.Created_By?.display_value || "N/A",
//         Created_By_Role: response?.Created_By_Role || "N/A",
//         Last_Modified_By_Role: response?.Last_Modified_By_Role || "N/A",
        
//         // Company Details
//         Company_CRM_ID: response?.Company_CRM_ID || response?.Company?.ID || "N/A",
//         Company_Status: "Active", // Default or derive from data if available
        
//         // Payment/Write-off info
//         Write_Off_Reason: response?.["Projection_Payment.Write_Off_Reason"] || "",
//         Payment_Remarks: response?.["Projection_Payment.Remarks"] || "",
//         Payment_Discount: response?.["Projection_Payment.Discount_Amount"] || "",
        
//         // Actions
//         Actions: response?.Actions_field || "",
        
//         // Additional fields that might be useful
//         Projection_Details: response?.Projection_Details || [],
//         CRM_Record_ID: response?.CRM_Record_ID || "N/A",
        
//         // Add any other fields from the original data that might be needed
//         Original_Data: response // Keep original data if needed for reference
//       };
      
//       gridData.push(gridRow);
//     } catch (error) {
//       console.error("Error processing projection row:", error, response);
//     }
//   });

//   return gridData;
// }

convertToProjectionData(data) {
  // Add null check for data
  if (!data || !Array.isArray(data)) {
    console.warn("Invalid data received in convertToProjectionData:", data);
    return [];
  }

  let gridData = [];
  
  // Initialize totals
  let totals = {
    all: {
      projectedAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
      count: 0
    },
    lastTwoMonths: {
      projectedAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
      count: 0
    },
    currentMonth: {
      projectedAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
      count: 0
    },
    nextMonth: {
      projectedAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
      count: 0
    }
  };

  // Get current date for section categorization
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth(); // 0-based

  // Parse date function for DD-MMM-YYYY format
  const parseDate = (dateStr) => {
    if (!dateStr) return null;
    
    const months = {
      "Jan": 0, "Feb": 1, "Mar": 2, "Apr": 3, "May": 4, "Jun": 5,
      "Jul": 6, "Aug": 7, "Sep": 8, "Oct": 9, "Nov": 10, "Dec": 11
    };
    
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    
    const day = parseInt(parts[0]);
    const month = months[parts[1]];
    const year = parseInt(parts[2]);
    
    if (isNaN(day) || month === undefined || isNaN(year)) return null;
    
    return new Date(year, month, day);
  };

  data.forEach((response, index) => {
    try {
      // Parse amounts - only using relevant fields
      const serviceAmount = parseFloat(response?.Service_Amount) || 0;
      const paidAmount = parseFloat(response?.Paid_Amount) || 0;
      const discountAmount = parseFloat(response?.Discount_Amount) || 0;
      
      // Total Paid = Paid Amount + Discount Amount
      const totalPaid = paidAmount + discountAmount;
      
      // Pending = Service Amount - Total Paid
      const pendingAmount = serviceAmount - totalPaid;

      // Determine which section this record belongs to
      let section = 'all'; // Default
      
      if (response?.Projection_Date) {
        try {
          const projectionDate = parseDate(response.Projection_Date);
          if (projectionDate) {
            const projectionMonth = projectionDate.getMonth();
            const projectionYear = projectionDate.getFullYear();
            
            // Check if it's within our range and categorize
            const isInRange = (
              (projectionYear === currentYear && projectionMonth >= currentMonth - 2 && projectionMonth <= currentMonth + 1) ||
              (projectionYear === currentYear - 1 && projectionMonth >= 11 && currentMonth === 0) ||
              (projectionYear === currentYear + 1 && projectionMonth === 0 && currentMonth === 11)
            );
            
            if (isInRange) {
              if (projectionMonth <= currentMonth - 1) {
                section = 'lastTwoMonths';
              } else if (projectionMonth === currentMonth) {
                section = 'currentMonth';
              } else if (projectionMonth === currentMonth + 1) {
                section = 'nextMonth';
              }
            }
          }
        } catch (e) {
          console.warn("Error parsing Projection_Date for categorization:", response.Projection_Date);
        }
      }

      // Parse Projection_Date to extract components if needed
      let projectionDay = response?.Projection_Day || "N/A";
      let projectionMonth = response?.Projection_Month || "N/A";
      let projectionYear = response?.Projection_Year || "N/A";

      let gridRow = {
        // Standard fields matching converttoGrdiData structure
        serialNumber: index + 1,
        id: response?.ID || "N/A",
        
        // Company Information
        Company_ID: response?.Company_Id || response?.Company?.ID || "N/A",
        Company_Name: response?.Company?.display_value || response?.Company_Name || "N/A",
        Parent_Company: response?.Parent_Company || "N/A",
        
        // Projection specific fields
        Projection_ID: response?.ID || "N/A",
        Projection_Status: response?.Projection_Status || "N/A",
        Projection_Date: response?.Projection_Date || "N/A",
        Projection_Day: projectionDay,
        Projection_Month: projectionMonth,
        Projection_Year: projectionYear,
        
        // Amount fields - CORRECTED calculations (paidDiscountAmount removed)
        Service_Amount: serviceAmount.toFixed(2),
        Paid_Amount: paidAmount.toFixed(2),
        Discount_Amount: discountAmount.toFixed(2),
        Paid_Discount_Amount: "0.00", // Set to 0.00 as it's useless
        Total_Paid: totalPaid.toFixed(2), // Paid Amount + Discount Amount
        Pending_Amount: pendingAmount.toFixed(2), // Service Amount - Total Paid
        
        // Service Information
        Service_Type: response?.Service_Type?.Service_Name || response?.Service_Type || "N/A",
        Recurring_Type: response?.Recurring_Type || "N/A",
        Recurring_Period: response?.Recurring_Period || "N/A",
        
        // Team Members
        RM_Name: response?.Receivable_Manager || "N/A",
        CM_Tax_Name: response?.CM_Tax_Name || "N/A",
        Consultant_Name: response?.CM_Name || "N/A",
        
        // Client Manager fields
        Client_Manager_Name: response?.CM_Name || "N/A",
        Client_Manager_Tax: response?.CM_Tax_Name || "N/A",
        
        // Date fields
        Created_Date: response?.Created_Time || "N/A",
        Last_Modified_Date: response?.Modified_Time || "N/A",
        Last_Modified_By: response?.Last_Modified_By || "N/A",
        
        // Created/Modified By
        Created_By: response?.Created_By?.display_value || "N/A",
        Created_By_Role: response?.Created_By_Role || "N/A",
        Last_Modified_By_Role: response?.Last_Modified_By_Role || "N/A",
        
        // Company Details
        Company_CRM_ID: response?.Company_CRM_ID || response?.Company?.ID || "N/A",
        Company_Status: "Active",
        
        // Payment/Write-off info
        Write_Off_Reason: response?.["Projection_Payment.Write_Off_Reason"] || "",
        Payment_Remarks: response?.["Projection_Payment.Remarks"] || "",
        Payment_Discount: response?.["Projection_Payment.Discount_Amount"] || "",
        
        // Actions
        Actions: response?.Actions_field || "",
        
        // Additional fields
        Projection_Details: response?.Projection_Details || [],
        CRM_Record_ID: response?.CRM_Record_ID || "N/A",
        
        // Section information
        Section: section,
        
        Original_Data: response
      };
      
      gridData.push(gridRow);
      
      // Update totals for all records - using CORRECTED values
      totals.all.projectedAmount += serviceAmount;
      totals.all.paidAmount += totalPaid; // Paid Amount + Discount Amount
      totals.all.pendingAmount += pendingAmount;
      totals.all.count++;
      
      // Update section-specific totals
      if (section !== 'all') {
        totals[section].projectedAmount += serviceAmount;
        totals[section].paidAmount += totalPaid;
        totals[section].pendingAmount += pendingAmount;
        totals[section].count++;
      }
      
    } catch (error) {
      console.error("Error processing projection row:", error, response);
    }
  });

  // Format totals to 2 decimal places
  const formattedTotals = {
    all: {
      projectedAmount: totals.all.projectedAmount.toFixed(2),
      paidAmount: totals.all.paidAmount.toFixed(2),
      pendingAmount: totals.all.pendingAmount.toFixed(2),
      count: totals.all.count
    },
    lastTwoMonths: {
      projectedAmount: totals.lastTwoMonths.projectedAmount.toFixed(2),
      paidAmount: totals.lastTwoMonths.paidAmount.toFixed(2),
      pendingAmount: totals.lastTwoMonths.pendingAmount.toFixed(2),
      count: totals.lastTwoMonths.count
    },
    currentMonth: {
      projectedAmount: totals.currentMonth.projectedAmount.toFixed(2),
      paidAmount: totals.currentMonth.paidAmount.toFixed(2),
      pendingAmount: totals.currentMonth.pendingAmount.toFixed(2),
      count: totals.currentMonth.count
    },
    nextMonth: {
      projectedAmount: totals.nextMonth.projectedAmount.toFixed(2),
      paidAmount: totals.nextMonth.paidAmount.toFixed(2),
      pendingAmount: totals.nextMonth.pendingAmount.toFixed(2),
      count: totals.nextMonth.count
    }
  };

  // Attach totals to the gridData array
  gridData.totals = formattedTotals;
  
  console.log("Projection Totals (paidDiscountAmount removed):", formattedTotals);
  
  return gridData;
}

  converttoViewcompany(data) {
    let gridData = [];
    console.log(data);
    data.forEach((response, index) => {
      let gridRow = {
        serialNumber: index + 1,

        Inquiry_Id: response.Inquiry_No,
        Company_ID: response.Company_Id,
        Parent_Company: response.Parent_Company || "N/A",
        Company_Name: response.Account_Name || "N/A",
        Company_Category: response.Company_Category || "N/A",
        Company_Type_Transaction: response.Company_Type || "N/A",
        OverlapCompany: response.Flying_Colour_Group_Company || "No",
        State_Name: response.State || "N/A",
        Formation_Type: response.Formation_Type?.name || "N/A",
        Inquiry_No: response.Inquiry_No?.name || "N/A",
        Client_Manager_Name: response.Client_Manager?.name || "N/A",
        Last_Followup: response.Last_Follow_Up || "N/A",
        License_Expiry_Date: response.License_Exp_Date || "N/A",
        Company_Status: response.Company_Status || "N/A",
        Contacted_By: response.Contacted_By || "N/A",
        Company_Age: response.Company_Age || "N/A",
        Sponsor_Name: response.Sponsor_Name || "N/A",
        Created_Date: response.Created_Date || "N/A",
        Joining_Date: response.Joining_Date || "N/A",
        Last_Modified_Date_By: response.Last_Modified_Date_By || "N/A",
        Referral_Source_Name: response.Referral_Source_Name || "N/A",
        W_Legal_Type: response.W_Legal_Type || "N/A",
        Client_Type: response.Client_Type || "N/A",
        License_Number: response.License_Number || "N/A",
        License_Issue_Date: response.License_Issue_Date || "N/A",
        W_License_Type: response.W_License_Type || "N/A",
        Status: response.Status || "N/A",
        Entity_Classification: response.Entity_Classification || "N/A",
        Lead_Source: response.Lead_Source?.name || "N/A",
        Client_Manager_Tax: response.Client_Manager_Tax?.name || "N/A",
        W_Activity_Group: response.W_Activity_Group || "N/A",
        Email: response.Email || "N/A",
        Phone: response.Phone || "N/A",
        Address: response.Address || "N/A",
        Remarks: response.Remarks || "N/A",
        Activity_Group: response.Activity_Group || "N/A",
        Sales_Person_Client_Manager_Client_Manager_Tax:
          response.Sales_Person_Client_Manager_Client_Manager_Tax?.name || "N/A",
        W_Freezone_Name_Offshore_Name_PRO_Services_Name:
          response.W_Freezone_Name_Offshore_Name_PRO_Services_Name || "N/A",
        FC_Group_Company: response.FC_Group_Company?.name || "N/A",
        License_Issued_Date: response.License_Issued_Date || "N/A",
        Last_Follow_Up_Date: response.Last_Follow_Up_On?.split("T")[0] || "N/A",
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

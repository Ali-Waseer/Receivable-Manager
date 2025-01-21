function convertPartnerApiToAggridFormat(listData) {
  return listData.map((item) => {
    const x = null;

    return {
      Partner_Name_Corporate_Name: item.Name,
      ShareHolder_Corporate: item.Partner_Type,
      Nationality: item.Nationality,
      Passport_No: item.Passport_No,
      Mobile: item.Mobile,
      Email: item.Email,
      Partner_Name_Corporate_Id: item.id,
      Emirates_Id_Expiry: item.Emirates_Id_Expiry,
      Passport_Expiry_Date: item.Passport_Expiry_Date,
      No_of_Share: null,
      Remaining_Shares: null,
      Compliance_Status: item.Partner_Compliance_Status,
      Compliance_Comments_details: item.Compliance_Comments,
      Role_in_License: null,
      Additional_Role: null,
      Registration_License_Number: item.Registration_License_Number,
      Residing_Incorporation: null,
      Exclude_SA: null,
      DIFC_Client: item.DIFC_Client,
      Company_Type: item.Company_Type,
      DOB: item.Date_of_Birth,
      Emirates_Id: item.Emirates_Id,
      Remarks: item.Remarks,
      Created_By_name: null,
      Created_By_id: item.Created_By.id,
      Created_Time: item.Created_Time,
      id: item.id,
      Country: item.Country,
      Gender: item.Gender,
    };
  });
}
function createComplianceRecordPartial(formParams) {
  // Type: formParams.type, it is going to sharedetails table type value should be new or existing 20225/01/01 workflow running here otherwise compliance table to shareholder table not create

  let Upload_Company_License = {
    Upload_Company_License: [
      {
        file_id: window.uploadedFileid,
      },
    ],
  };
  let Upload_Passport = {
    Upload_Passport: [
      {
        file_id: window.uploadedFileid,
      },
    ],
  };
  let remarkswithzfsid = formParams.remarks + setZfsid(window.uploadedFileid);
  let addobject = {
    New_Existing: formParams.type,
    Type: formParams.type,
    Company_Type: formParams.companyType,
    Name: formParams.deal,
    Deal: formParams.deal,

    Compliance_Status: formParams.complianceStatus || "Requested",
    Compliance_Type: formParams.complianceType,
    Company_Name: formParams.companyName,
    Full_Name_as_on_Passport: formParams.fullName,
    Date_of_Birth: formParams.dob,
    Nationality: formParams.nationality,
    Gender: formParams.gender,
    Country: formParams.country,
    Registration_License_Number: formParams.registrationNo,

    Passport_No: formParams.passportNo,

    Role_in_License: formParams.roleInLicense,
    No_of_Share: formParams.numberOfShares,
    Additional_Role: [formParams.additionalRole],
    Email_Id: formParams.email,
    Mobile: formParams.mobile,
    Exclude_SA: formParams.Exclude,
    DIFC_Client: formParams.difcClient,

    Remarks: formParams.remarks,
    UAE_Resident: formParams.uaeResident,
    Emirates_Id: formParams.emirateId,
    Remaining_Shares: formParams.remainingShares,
  };

  if (window.uploadedFileid != "") {
    if (
      formParams.complianceType.toLowerCase() ===
      compliance.ShareHolderTypeEm.CORPORATE.toLowerCase()
    ) {
      addobject = {
        ...addobject,
        ...Upload_Company_License,
      };
    } else {
      addobject = {
        ...addobject,
        ...Upload_Passport,
      };
    }
  }

  return addobject;
}
let uploadfiletestid = {
  Upload_Company_License: [
    {
      file_id:
        "3dcbe2602d2d2376cd32b2c511ed3114fc6e4df6a47cf575be77c34d584ddc4757bf971e5705bf0606e75ed0336694d9",
    },
  ],
};

// let uploadfiletestid = {
//   Upload_Company_License: [
//     {
//       file_id:
//         "b3ff80e9f8e84c79ae37c20797aec6d28cc435a4a0edd4a3134c747b3366bf69a97e9779ec06858ad88ed8c99b924451",
//     },
//   ],
// };
function EditComplianceRecordPartial(formParams) {
  let Upload_Company_License = {
    Company_License: [
      {
        file_id: window.uploadedFileid,
      },
    ],
  };
  let Upload_Passport = {
    Passport: [
      {
        file_id: window.uploadedFileid,
      },
    ],
  };

  let isdeleteoldfile = {
    isdeleteoldfile: window.hasNewfileuploadedonEdit && window.IsEditable,
  };

  //this only for temporary
  let remarkswithzfsid = formParams.remarks + setZfsid(window.uploadedFileid);
  // Type: formParams.complianceType, it is going to shareholder table type value should be new or existing 20225/01/01 workflow running here otherwise compliance table to shareholder table not create
  let editobject = {
    New_Existing: formParams.type,
    Type: formParams.complianceType,
    Company_Type: formParams.companyType,
    Name: formParams.deal,
    Deal: formParams.deal,

    Compliance_Status: formParams.complianceStatus || "Requested",
    Compliance_Type: formParams.complianceType,
    Company_Name: formParams.companyName,
    Full_Name_as_on_Passport: formParams.fullName,
    Date_of_Birth: formParams.dob,
    Nationality: formParams.nationality,
    Gender: formParams.gender,
    Country: formParams.country,
    Registration_License_Number: formParams.registrationNo,

    Passport_No: formParams.passportNo,

    Role_in_License: formParams.roleInLicense,
    No_of_Share: formParams.numberOfShares,
    Additional_Role: [formParams.additionalRole],
    Email_Id: formParams.email,
    Mobile: formParams.mobile,
    Exclude_SA: formParams.Exclude,
    DIFC_Client: formParams.difcClient,

    Remarks: formParams.remarks,
    UAE_Resident: formParams.uaeResident,
    Emirates_Id: formParams.emirateId,
    Remaining_Shares: formParams.remainingShares,
    oldfile_id: window.edit_oldfileid,
  };
  if (window.uploadedFileid != "") {
    if (
      formParams.complianceType.toLowerCase() ===
      compliance.ShareHolderTypeEm.CORPORATE.toLowerCase()
    ) {
      editobject = {
        ...editobject,
        ...Upload_Company_License,
        ...isdeleteoldfile,
      };
    } else {
      editobject = {
        ...editobject,
        ...Upload_Passport,
        ...isdeleteoldfile,
      };
    }
  }

  return editobject;
}

function jsonToEditableFormFieldRecord(data) {
  console.log(data);
  //this we add for previewing file
  file_id = null;
  Company_License_doc = data.Company_License;
  Passport_doc = data.Passport;
  if (Company_License_doc) {
    file_id = Company_License_doc[0]["attachment_Id"];
  }
  if (Passport_doc) {
    file_id = Passport_doc[0]["attachment_Id"];
  }
  //this we add for previewing file
  return {
    file_id: file_id,
    type: data.Type,
    newexisting: data.New_Existing,

    deal: data.Deal.name,
    dealid: data.Deal.id,
    uaeResident: data.UAE_Resident,
    companytype: data.Company_Type,
    complianceStatus: data.Compliance_Status || "Requested",
    compliancetype:
      data.Compliance_Type ||
      (data.Company_Type == null
        ? compliance.ShareHolderTypeEm.SHAREHOLDER
        : compliance.ShareHolderTypeEm.CORPORATE),
    companyName: data.Partner_Name_Corporate_Name.name,
    fullName: data.Partner_Name_Corporate_Name.name,
    partnerid: data.Partner_Name_Corporate_Name.id,
    dob: data.DOB,
    nationality: data.Nationality,
    gender: data.Gender,
    country: data.Country || data.Residing_Incorporation,
    registrationNo: data.Registration_License_Number,
    emirateId: data.Emirates_Id,
    passportNo: data.Passport_No,
    uploadPassport: data.Passport,
    roleInLicense: data.Role_in_License,
    numberOfShares: data.No_of_Share,
    additionalRole: data.Additional_Role[0],
    email: data.Email,
    mobile: data.Phone,
    excludesa: data.Exclude_SA,
    difcClient: data.DIFC_Client,
    remaining_shares: data.Remaining_Shares,
    registration_license_number: data.Registration_License_Number,
    uploadLicense: data.Company_License,
    remarks: data.Remarks,
    residing_incorporation: data.Residing_Incorporation,
    uae_resident: data.UAE_Resident,
    zfsid: getZfsFilefromRemarkscoloumn(data.Remarks),
  };
}

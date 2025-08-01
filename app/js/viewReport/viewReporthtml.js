function viewReportHtml() {
  // i stopped this due to iframe dynamicall cant change the data
  const template = ` 
  <div class="container2">
    <style>
        #reporttable table {
            width: 100%;
            table-layout: fixed;
        }

        #reporttable td {
            max-width: 100px !important;
            word-wrap: break-word;
            text-align: left;
            padding: 8px;
        }
    </style>

    <h3 class="mb-1 title-head">Compliance Report</h3>
    <table id="reporttable" class="table table-striped table-hover table-bordered table-sm">
        <thead class="table-dark">

        </thead>
        <tbody>
            <!-- First 5 Rows Horizontal -->

            <tr class="corporate_view_report_css">
                <td><strong>Company Name</strong></td>
                <td>
                    <p id="companyName_report">[Company Name]</p>
                </td>
                <td><strong>Company Type</strong></td>
                <td>
                    <p id="companyType_report">[Company Type]</p>
                </td>
                <td><strong>Registration / License Number</strong></td>
                <td>
                    <p id="registrationNo_report">[Registration / License Number]</p>
                </td>
            </tr>
            <tr class="shareholder_view_css">
                <td><strong>Full Name as on Passport</strong></td>
                <td>
                    <p id="fullName_report">[Full Name]</p>
                </td>
                <td><strong>Date of Birth</strong></td>
                <td>
                    <p id="dob_report">[Date of Birth]</p>
                </td>
                <td><strong>Nationality</strong></td>
                <td>
                    <p id="nationality_report">[Nationality]</p>
                </td>
            </tr>
            <tr class="common_view_css">
                <td><strong>Deal</strong></td>
                <td>
                    <p id="deal_report">[Deal]</p>
                </td>
                <td><strong>Type</strong></td>
                <td>
                    <p id="type_report">[Type]</p>
                </td>

                <td><strong>Role in License</strong></td>
                <td>
                    <p id="roleInLicense_report">[Role in License]</p>
                </td>

            </tr>
            <tr class="common_view_css">
                <td><strong>Compliance Type</strong></td>

                <td>
                    <p id="complianceType_report">[Compliance Type]</p>
                </td>
                <td><strong>Existing Partner/Sponsor</strong></td>
                <td>
                    <p id="partnerSponsor_report">[Existing Partner/Sponsor]</p>
                </td>
                <td><strong>Compliance Status</strong></td>
                <td>
                    <p id="complianceStatus_report">[Compliance Status]</p>
                </td>

            </tr>
            <tr class="common_view_css">

                <td><strong>Remaining Shares</strong></td>
                <td>
                    <p id="remainingShares_report">[Remaining Shares]</p>
                </td>
                <td><strong>No of Shares</strong></td>
                <td>
                    <p id="numberOfShares_report">[Number of Shares]</p>
                </td>

                <td><strong>Country (Residing)</strong></td>
                <td>
                    <p id="country_report">[Country]</p>
                </td>
            </tr>

            <tr class="shareholder_view_css">
                <td><strong>Gender</strong></td>
                <td>
                    <p id="gender_report">[Gender]</p>
                </td>
                <td><strong>UAE Resident</strong></td>
                <td>
                    <p id="uaeResident_report">[UAE Resident]</p>
                </td>
                <td><strong>Emirate ID</strong></td>
                <td>
                    <p id="emirateId_report">[Emirate ID]</p>
                </td>


            </tr>
            <tr class="shareholder_view_css">
                <td><strong>Passport No</strong></td>
                <td>
                    <p id="passportNo_report">[Passport No]</p>
                </td>
                <td><strong>Uploaded Passport</strong></td>
                <td>
                    <p id="uploadPassport_report"> </p> <button id="download_report_passport"
                        style="background-color: #eb6e12;" class="btn btn-primary">Download
                        File</button>

                </td>

                <td><strong>Additional Role</strong></td>
                <td>
                    <p id="additionalRole_report">[Additional Role]</p>
                </td>
            </tr>

            <tr>


            </tr>
            <!-- Continue with the rest of the rows normally -->
            <tr class="shareholder_view_css">
                <td><strong>Email ID</strong></td>
                <td>
                    <p id="email_report">[Email]</p>
                </td>
                <td><strong>Mobile No</strong></td>
                <td>
                    <p id="mobile_report">[Mobile No]</p>
                </td>
                <td><strong>Exclude SA?</strong></td>
                <td>
                    <p id="Exclude_report">[Exclude SA]</p>
                </td>
            </tr>
            <tr class="common_view_css">
                <td><strong>DIFC Client?</strong></td>
                <td>
                    <p id="difcClient_report">[DIFC Client]</p>
                </td>
                <td class="corporate_view_report_css"><strong>Uploaded License</strong></td>
                <td class="corporate_view_report_css">
                    <p id="uploadLicense_report"></p>
                    <button id="download_report_license" class="btn btn-primary"
                        style="background-color: #eb6e12;">Download File</button>
                </td>
                <td><strong>Remarks</strong></td>
                <td>
                    <p id="remarks_report">[Remarks]</p>
                </td>
            </tr>
        </tbody>

    </table>
</div>  `;
  return template;
}

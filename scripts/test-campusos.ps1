$ErrorActionPreference = "Continue"
$base = "http://localhost:8082"
$results = [System.Collections.Generic.List[object]]::new()

function Test-Api {
    param(
        [string]$Name,
        [string]$Path,
        [string]$Token
    )

    try {
        $response = Invoke-RestMethod `
            -Uri "$base$Path" `
            -Method Get `
            -Headers @{ Authorization = "Bearer $Token" }

        $results.Add([PSCustomObject]@{
            Test = $Name
            Result = "PASS"
            Details = "HTTP 200"
        })
    }
    catch {
        $status = "ERROR"
        if ($_.Exception.Response) {
            $status = [int]$_.Exception.Response.StatusCode
        }

        $results.Add([PSCustomObject]@{
            Test = $Name
            Result = "FAIL"
            Details = "HTTP $status"
        })
    }
}

Write-Host "`n========== CAMPUSOS AUTOMATED TEST ==========" -ForegroundColor Cyan

if ($loginResponse.accessToken) {
    Test-Api "Student authentication" "/api/users/me" $loginResponse.accessToken
    Test-Api "Student profile" "/api/students/me/profile" $loginResponse.accessToken
    Test-Api "Student application list" "/api/students/me/applications" $loginResponse.accessToken
    Test-Api "Student job matches" "/api/students/me/job-matches" $loginResponse.accessToken
} else {
    Write-Host "Student token missing - login required." -ForegroundColor Yellow
}

if ($recruiterLogin.accessToken) {
    Test-Api "Recruiter authentication" "/api/users/me" $recruiterLogin.accessToken
    Test-Api "Recruiter company profile" "/api/recruiters/me/company" $recruiterLogin.accessToken
    Test-Api "Recruiter job list" "/api/recruiters/me/jobs" $recruiterLogin.accessToken
    Test-Api "Recruiter applicants" "/api/recruiters/me/jobs/3/applications" $recruiterLogin.accessToken
    Test-Api "Candidate profile access" "/api/recruiters/me/applications/3/candidate-profile" $recruiterLogin.accessToken
} else {
    Write-Host "Recruiter token missing - login required." -ForegroundColor Yellow
}

if ($adminLogin.accessToken) {
    Test-Api "Admin authentication" "/api/users/me" $adminLogin.accessToken
    Test-Api "Admin analytics" "/api/admin/analytics" $adminLogin.accessToken
    Test-Api "Admin users" "/api/admin/users" $adminLogin.accessToken
} else {
    Write-Host "Admin token missing - login required." -ForegroundColor Yellow
}

Write-Host "`n========== TEST RESULTS ==========" -ForegroundColor Cyan
$results | Format-Table -AutoSize

$passed = @($results | Where-Object Result -eq "PASS").Count
$failed = @($results | Where-Object Result -eq "FAIL").Count

Write-Host "PASSED: $passed | FAILED: $failed" -ForegroundColor Green

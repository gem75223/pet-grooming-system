$baseUrl = "http://localhost:8081"

# 1. Create Customer
$customerBody = @{
    name     = "Adv Test Owner"
    email    = "adv_test_$(Get-Random)@example.com"
    phone    = "0911223344"
    password = "password"
} | ConvertTo-Json

try {
    $c = Invoke-RestMethod -Uri "$baseUrl/customers" -Method Post -Body $customerBody -ContentType "application/json"
    Write-Host "✅ Created Customer: $($c.name) (ID: $($c.id))"
}
catch {
    Write-Host "❌ Failed to create customer: $_"
    exit
}

# 2. Create Pets (Large, Medium, Small)
function Create-Pet ($name, $size) {
    $body = @{
        name  = $name
        size  = $size
        type  = "Dog"
        owner = @{ id = $c.id }
    } | ConvertTo-Json
    return Invoke-RestMethod -Uri "$baseUrl/pets" -Method Post -Body $body -ContentType "application/json"
}

$pLarge = Create-Pet "BigDog" "Large"
$pMedium = Create-Pet "MidDog" "Medium"
$pSmall = Create-Pet "SmallDog" "Small"

Write-Host "✅ Created Pets: Large($($pLarge.id)), Medium($($pMedium.id)), Small($($pSmall.id))"

# 3. Book Appointments
$startTime = (Get-Date).AddDays(1).ToString("yyyy-MM-ddTHH:00:00")
Write-Host "📅 Booking for: $startTime"

function Book-Appt ($petId, $service) {
    $body = @{
        startTime   = $startTime
        endTime     = $startTime # Dummy, backend calcs it
        serviceType = $service
        customer    = @{ id = $c.id }
        pet         = @{ id = $petId }
    } | ConvertTo-Json

    try {
        $res = Invoke-RestMethod -Uri "$baseUrl/appointments" -Method Post -Body $body -ContentType "application/json"
        Write-Host "✅ Booked for Pet $petId ($service). EndTime: $($res.endTime)"
    }
    catch {
        Write-Host "⚠️ Booking failed for Pet ${petId}: $($_.ErrorDetails.Message)"
        if ($_.Exception.Response.StatusCode -eq [System.Net.HttpStatusCode]::Conflict) {
            Write-Host "   -> Expected Conflict (409) matched!"
        }
    }
}

# Test 1: Book Large Dog (Basic Bath = 90 + 60 = 150m)
Book-Appt $pLarge.id "Basic Bath"

# Test 2: Book Medium Dog (Full Grooming = 120 + 30 = 150m)
Book-Appt $pMedium.id "Full Grooming"

# Test 3: Book Small Dog (Should Fail)
Book-Appt $pSmall.id "Basic Bath"

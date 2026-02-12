$baseUrl = "http://localhost:8081"

# 1. Create Customer
$customerBody = @{
    name     = "PS Test Owner"
    email    = "ps_test_owner_$(Get-Random)@example.com"
    phone    = "0987654321"
    password = "password"
} | ConvertTo-Json

try {
    $customerResponse = Invoke-RestMethod -Uri "$baseUrl/customers" -Method Post -Body $customerBody -ContentType "application/json"
    Write-Host "✅ Created Customer ID: $($customerResponse.id)"
}
catch {
    Write-Host "❌ Failed to create customer: $_"
    exit
}

# 2. Create Pet
$petBody = @{
    name     = "PS Test Pet"
    breed    = "Robo-Dog"
    type     = "Dog"
    size     = "Medium"
    gender   = "Male"
    birthday = "2025-01-01"
    weight   = "10.5"
    neutered = "Yes"
    note     = "Created via PowerShell"
    owner    = @{ id = $customerResponse.id }
} | ConvertTo-Json

try {
    $petResponse = Invoke-RestMethod -Uri "$baseUrl/pets" -Method Post -Body $petBody -ContentType "application/json"
    Write-Host "✅ Created Pet ID: $($petResponse.id)"
    Write-Host "   Type: $($petResponse.type)"
    Write-Host "   Gender: $($petResponse.gender)"
    Write-Host "   Owner: $($petResponse.owner.name)"
}
catch {
    Write-Host "❌ Failed to create pet: $_"
    Write-Host "   Error Details: $($_.ErrorDetails.Message)"
}

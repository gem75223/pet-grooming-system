$env:JAVA_HOME = "C:\Program Files\RedHat\java-1.8.0-openjdk-1.8.0.312-2"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

$mvnPath = "C:\Users\Gem_Hsu.DOMAIN\git\pxmart\tools\apache-maven-3.9.6\bin\mvn.cmd"
Write-Host "Starting Pet Grooming Backend using $mvnPath..."
cd backend
& $mvnPath spring-boot:run

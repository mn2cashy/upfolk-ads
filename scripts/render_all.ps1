$bash = "C:\Program Files\Git\bin\bash.exe"
$kit = "/c/Users/markn/AppData/Local/hermes/skills/creative/remotion-cloud-render/scripts/cloud-render.sh"
$dir = "/c/Users/markn/Documents/Upfolk-Ads"
foreach ($c in @("CompetitiveLand", "CompetitivePort", "NinePMLand", "NinePMPort", "SmallListLand", "SmallListPort")) {
  Write-Output "=== $c"
  & $bash $kit $dir $c 4
  if ($LASTEXITCODE -ne 0) { throw "failed $c" }
}

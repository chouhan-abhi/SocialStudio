Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
electronExe = fso.BuildPath(appDir, "node_modules\electron\dist\electron.exe")

If fso.FileExists(electronExe) Then
  WshShell.CurrentDirectory = appDir
  WshShell.Run """" & electronExe & """ .", 0, False
Else
  MsgBox "Electron is not installed yet. Run npm install in " & appDir, vbExclamation, "Social Studio"
End If

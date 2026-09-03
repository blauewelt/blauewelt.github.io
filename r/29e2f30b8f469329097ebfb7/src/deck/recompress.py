import zipfile, sys, os
src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
items = [(it.filename, it.date_time, zin.read(it.filename)) for it in zin.infolist()]
zin.close()
zout = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED, compresslevel=9)
for name, dt, data in items:
    zi = zipfile.ZipInfo(name, dt)
    zi.compress_type = zipfile.ZIP_DEFLATED
    zi.external_attr = 0o600 << 16
    zout.writestr(zi, data)
zout.close()
print(f"{os.path.getsize(src)/1024:.0f} KB -> {os.path.getsize(dst)/1024:.0f} KB")

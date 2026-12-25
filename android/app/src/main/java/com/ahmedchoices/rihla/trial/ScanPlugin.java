package com.ahmedchoices.rihla.trial;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.media.ExifInterface;
import android.net.Uri;
import android.provider.MediaStore;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * يقرأ النص الإنجليزي من صورة صفحة. القراءة داخل الجوال، والصورة لا تُرسل إلى أي جهة وتُحذف بعد القراءة.
 * التصوير بتطبيق الكاميرا نفسه، فلا يحتاج التطبيق إلى إذن الكاميرا ولا إلى إذن الصور.
 */
@CapacitorPlugin(name = "RihlaScan")
public class ScanPlugin extends Plugin {

    private static final int MAX_SIDE = 4096;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();

    private File photo() {
        return new File(getContext().getCacheDir(), "rihla-scan.jpg");
    }

    @PluginMethod
    public void camera(PluginCall call) {
        photo().delete();
        Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", photo());
        Intent intent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, uri);
        intent.setClipData(ClipData.newRawUri("", uri));
        intent.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        open(call, intent, "photoTaken");
    }

    @PluginMethod
    public void gallery(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_GET_CONTENT).setType("image/*").addCategory(Intent.CATEGORY_OPENABLE);
        open(call, intent, "photoPicked");
    }

    /** صورة جاهزة بترميز base64 */
    @PluginMethod
    public void read(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("missing data");
            return;
        }
        worker.execute(() -> {
            try {
                byte[] b = Base64.decode(data, Base64.DEFAULT);
                recognize(call, BitmapFactory.decodeByteArray(b, 0, b.length), 0);
            } catch (Exception | OutOfMemoryError e) {
                call.reject("unreadable");
            }
        });
    }

    private void open(PluginCall call, Intent intent, String callback) {
        try {
            startActivityForResult(call, intent, callback);
        } catch (ActivityNotFoundException e) {
            call.reject("no app");
        }
    }

    @ActivityCallback
    private void photoTaken(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (result.getResultCode() != Activity.RESULT_OK || photo().length() == 0) {
            photo().delete();
            call.reject("cancel");
            return;
        }
        load(call, Uri.fromFile(photo()));
    }

    @ActivityCallback
    private void photoPicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = result.getData() == null ? null : result.getData().getData();
        if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
            call.reject("cancel");
            return;
        }
        load(call, uri);
    }

    private void load(PluginCall call, Uri uri) {
        worker.execute(() -> {
            try {
                BitmapFactory.Options o = new BitmapFactory.Options();
                o.inJustDecodeBounds = true;
                try (InputStream in = stream(uri)) {
                    BitmapFactory.decodeStream(in, null, o);
                }
                o.inJustDecodeBounds = false;
                o.inSampleSize = 1;
                while (Math.max(o.outWidth, o.outHeight) / o.inSampleSize > MAX_SIDE) o.inSampleSize *= 2;
                Bitmap bitmap;
                try (InputStream in = stream(uri)) {
                    bitmap = BitmapFactory.decodeStream(in, null, o);
                }
                recognize(call, bitmap, turn(uri));
            } catch (Exception | OutOfMemoryError e) {
                call.reject("unreadable");
            } finally {
                photo().delete();
            }
        });
    }

    private InputStream stream(Uri uri) throws IOException {
        InputStream in = getContext().getContentResolver().openInputStream(uri);
        if (in == null) throw new IOException("empty");
        return in;
    }

    private int turn(Uri uri) {
        try (InputStream in = stream(uri)) {
            switch (new ExifInterface(in).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1)) {
                case ExifInterface.ORIENTATION_ROTATE_90:
                    return 90;
                case ExifInterface.ORIENTATION_ROTATE_180:
                    return 180;
                case ExifInterface.ORIENTATION_ROTATE_270:
                    return 270;
                default:
                    return 0;
            }
        } catch (IOException e) {
            return 0;
        }
    }

    private void recognize(PluginCall call, Bitmap bitmap, int rotation) {
        if (bitmap == null) {
            call.reject("unreadable");
            return;
        }
        TextRecognizer reader = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
        reader
            .process(InputImage.fromBitmap(bitmap, rotation))
            .addOnSuccessListener(text -> call.resolve(new JSObject().put("text", text.getText())))
            .addOnFailureListener(e -> call.reject("unreadable"))
            .addOnCompleteListener(t -> reader.close());
    }

    @Override
    protected void handleOnDestroy() {
        worker.shutdown();
    }
}

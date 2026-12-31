plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.compose.compiler)
}

val releaseStorePath = providers.environmentVariable("AURA_RELEASE_KEYSTORE").orNull?.trim()?.takeIf { it.isNotEmpty() }
val releaseStorePassword = providers.environmentVariable("AURA_RELEASE_STORE_PASSWORD").orNull
val releaseKeyAlias = providers.environmentVariable("AURA_RELEASE_KEY_ALIAS").orNull?.trim()?.takeIf { it.isNotEmpty() }
val releaseKeyPassword = providers.environmentVariable("AURA_RELEASE_KEY_PASSWORD").orNull
val resolvedReleaseStoreFile = releaseStorePath?.let { path ->
    File(path).takeIf { it.isAbsolute } ?: rootProject.file(path)
}
val hasCompleteReleaseSigning =
    resolvedReleaseStoreFile != null &&
        !releaseStorePassword.isNullOrEmpty() &&
        releaseKeyAlias != null &&
        !releaseKeyPassword.isNullOrEmpty()

android {
    namespace = "com.aura.phone"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.aura.phone"
        minSdk = 29
        targetSdk = 36
        versionCode = 52
        versionName = "1.0.19"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    base {
        archivesName.set("aura-phone-${defaultConfig.versionName}")
    }

    signingConfigs {
        if (hasCompleteReleaseSigning) {
            create("release") {
                storeFile = resolvedReleaseStoreFile
                storePassword = releaseStorePassword
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.findByName("release")
        }
        debug {
            applicationIdSuffix = ".debug"
            isDebuggable = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
        freeCompilerArgs += listOf(
            "-opt-in=androidx.compose.material3.ExperimentalMaterial3Api",
            "-opt-in=kotlinx.coroutines.ExperimentalCoroutinesApi"
        )
    }

    buildFeatures {
        compose = true
    }

    testOptions {
        unitTests.isReturnDefaultValues = true
    }

    packaging {
        resources {
            // Java 9 OSGi metadata from FreeMarker and JSpecify is unused on Android.
            excludes += "META-INF/versions/9/OSGI-INF/MANIFEST.MF"
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
            excludes += "META-INF/LICENSE.md"
            excludes += "META-INF/LICENSE-notice.md"
        }
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)

    implementation(platform(libs.androidx.compose.bom))
    // Share the FlowRow API between the app and its independently compiled test APK.
    implementation(libs.androidx.compose.foundation)
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.text.google.fonts)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    // Only test APKs need the extended icon set. Keep its dex out of the app.
    androidTestImplementation(libs.androidx.compose.material.icons.extended)

    implementation(libs.androidx.navigation.compose)
    implementation(libs.kotlinx.coroutines.core)
    implementation(libs.kotlinx.coroutines.android)
    implementation(libs.coil.compose)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.libphonenumber)
    implementation(libs.ezvcard)
    implementation(libs.zxing.core)

    testImplementation(libs.junit)
    testImplementation(libs.kotlinx.coroutines.test)
    testImplementation(libs.turbine)
    testImplementation(libs.mockk)

    androidTestImplementation(libs.androidx.test.ext.junit)
    androidTestImplementation(libs.androidx.test.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.compose.foundation)
    androidTestImplementation(libs.androidx.compose.ui.test.junit4)

    debugImplementation(libs.androidx.compose.ui.tooling)
    debugImplementation(libs.androidx.compose.ui.test.manifest)
}

gradle.taskGraph.whenReady {
    val releaseTasks = allTasks.filter {
        it.name in setOf("packageRelease", "assembleRelease", "bundleRelease")
    }
    if (releaseTasks.isNotEmpty()) {
        if (!hasCompleteReleaseSigning) {
            throw GradleException(
                "Release signing is not configured. Set AURA_RELEASE_KEYSTORE, " +
                    "AURA_RELEASE_STORE_PASSWORD, AURA_RELEASE_KEY_ALIAS, and AURA_RELEASE_KEY_PASSWORD " +
                    "(debug keystore fallback is disabled for release builds)."
            )
        }
        if (resolvedReleaseStoreFile?.isFile != true) {
            throw GradleException(
                "AURA_RELEASE_KEYSTORE file does not exist: ${resolvedReleaseStoreFile?.absolutePath}"
            )
        }
    }
}

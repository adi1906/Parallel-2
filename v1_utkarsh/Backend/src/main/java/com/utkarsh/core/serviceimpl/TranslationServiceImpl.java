package com.utkarsh.core.serviceimpl;

import com.google.cloud.translate.Translate;
import com.google.cloud.translate.TranslateOptions;
import com.google.cloud.translate.Translation;
import org.springframework.stereotype.Service;

@Service
public class TranslationServiceImpl {

    private final Translate translate = TranslateOptions.getDefaultInstance().getService();

    public String translate(String text, String sourceLang, String targetLang) {
        if (text == null || text.isBlank()) return text;

        Translation translation = translate.translate(
            text,
            Translate.TranslateOption.sourceLanguage(sourceLang),
            Translate.TranslateOption.targetLanguage(targetLang)
        );

        return translation.getTranslatedText();
    }

    public String marathiToEnglish(String marathiText) {
        return translate(marathiText, "mr", "en");
    }

    public String englishToMarathi(String englishText) {
        return translate(englishText, "en", "mr");
    }
}

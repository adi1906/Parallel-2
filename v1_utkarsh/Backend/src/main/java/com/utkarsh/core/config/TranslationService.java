package com.utkarsh.core.config;

import com.google.cloud.translate.Translate;
import com.google.cloud.translate.TranslateOptions;
import com.google.cloud.translate.Translation;
import org.springframework.stereotype.Service;

@Service
public class TranslationService {

    private final Translate translate = TranslateOptions.getDefaultInstance().getService();

    public String translateToEnglish(String marathiText) {
        Translation translation = translate.translate(
            marathiText,
            Translate.TranslateOption.sourceLanguage("mr"),
            Translate.TranslateOption.targetLanguage("en")
        );
        return translation.getTranslatedText();
    }
}

package com.triptune.util;

import com.triptune.entity.Destination;
import com.triptune.entity.Attraction;
import com.triptune.repository.DestinationRepository;
import com.triptune.repository.AttractionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final DestinationRepository destinationRepository;
    private final AttractionRepository attractionRepository;

    @Override
    public void run(String... args) throws Exception {
        if (destinationRepository.count() == 0) {
            initializeDestinations();
        }
    }

    private void initializeDestinations() {
        // Rishikesh
        Destination rishikesh = createDestination("rishikesh", "Rishikesh", "India",
            "A spiritual haven with adventure activities and serene landscapes.",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
            "adventure", "low", Arrays.asList("friends", "solo"), 8, 7);

        // Ooty
        Destination ooty = createDestination("ooty", "Ooty", "India",
            "A peaceful hill station perfect for family relaxation and nature walks.",
            "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800",
            "relaxed", "medium", Arrays.asList("family", "couple"), 9, 6);

        // Jaipur
        Destination jaipur = createDestination("jaipur", "Jaipur", "India",
            "The Pink City rich in history, palaces, and cultural heritage.",
            "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800",
            "cultural", "high", Arrays.asList("couple", "family"), 6, 10);

        // Goa
        Destination goa = createDestination("goa", "Goa", "India",
            "Beaches, nightlife, and vibrant food scene for foodies and adventurers.",
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
            "foodie", "medium", Arrays.asList("friends", "colleagues"), 7, 8);

        // Kerala
        Destination kerala = createDestination("kerala", "Kerala", "India",
            "Backwaters, spice plantations, and wildlife for nature lovers.",
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
            "nature", "medium", Arrays.asList("family", "solo"), 10, 9);

        // Agra
        Destination agra = createDestination("agra", "Agra", "India",
            "Home to the Taj Mahal, perfect for cultural and romantic trips.",
            "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800",
            "cultural", "medium", Arrays.asList("couple", "family"), 5, 10);

        // Darjeeling
        Destination darjeeling = createDestination("darjeeling", "Darjeeling", "India",
            "Tea gardens, mountain views, and Himalayan culture.",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
            "relaxed", "low", Arrays.asList("family", "solo"), 8, 7);

        // Varanasi
        Destination varanasi = createDestination("varanasi", "Varanasi", "India",
            "Spiritual city with ancient temples and Ganges rituals.",
            "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800",
            "cultural", "low", Arrays.asList("solo", "friends"), 6, 10);

        destinationRepository.saveAll(Arrays.asList(rishikesh, ooty, jaipur, goa, kerala, agra, darjeeling, varanasi));

        // Initialize attractions for each destination
        initializeAttractions();
    }

    private Destination createDestination(String id, String name, String country, String description,
                                       String imageUrl, String mood, String budget,
                                       List<String> travelTypes, int ecoRating, int culturalRating) {
        Destination destination = new Destination();
        destination.setDestinationId(id);
        destination.setName(name);
        destination.setCountry(country);
        destination.setDescription(description);
        destination.setImageUrl(imageUrl);
        destination.setMood(mood);
        destination.setBudget(budget);
        destination.setTravelTypes(travelTypes);
        destination.setEcoRating(ecoRating);
        destination.setCulturalRating(culturalRating);
        return destination;
    }

    private void initializeAttractions() {
        // Get destinations
        Destination rishikesh = destinationRepository.findByDestinationId("rishikesh").get();
        Destination ooty = destinationRepository.findByDestinationId("ooty").get();
        Destination jaipur = destinationRepository.findByDestinationId("jaipur").get();
        Destination goa = destinationRepository.findByDestinationId("goa").get();
        Destination kerala = destinationRepository.findByDestinationId("kerala").get();
        Destination agra = destinationRepository.findByDestinationId("agra").get();
        Destination darjeeling = destinationRepository.findByDestinationId("darjeeling").get();
        Destination varanasi = destinationRepository.findByDestinationId("varanasi").get();

        // Rishikesh attractions
        List<Attraction> rishikeshAttractions = Arrays.asList(
            createAttraction("Arrival and check-in", "Morning", 2, true, false, "adventure", "low",
                           Arrays.asList("friends", "solo"), 8, 5, rishikesh),
            createAttraction("River rafting on Ganges", "Afternoon", 3, true, false, "adventure", "low",
                           Arrays.asList("friends", "solo"), 9, 6, rishikesh),
            createAttraction("Yoga session", "Afternoon", 2, false, true, "relaxed", "low",
                           Arrays.asList("solo", "friends"), 7, 8, rishikesh),
            createAttraction("Bonfire and music", "Evening", 2, false, false, "adventure", "low",
                           Arrays.asList("friends", "solo"), 6, 7, rishikesh)
        );

        // Ooty attractions
        List<Attraction> ootyAttractions = Arrays.asList(
            createAttraction("Botanical Gardens visit", "Morning", 2, true, false, "relaxed", "medium",
                           Arrays.asList("family", "couple"), 9, 6, ooty),
            createAttraction("Horse riding", "Afternoon", 2, true, false, "relaxed", "medium",
                           Arrays.asList("family", "couple"), 8, 5, ooty),
            createAttraction("Tea tasting", "Afternoon", 1, false, true, "relaxed", "medium",
                           Arrays.asList("family", "couple"), 7, 7, ooty)
        );

        // Jaipur attractions
        List<Attraction> jaipurAttractions = Arrays.asList(
            createAttraction("City Palace visit", "Morning", 3, false, true, "cultural", "high",
                           Arrays.asList("couple", "family"), 6, 10, jaipur),
            createAttraction("Amber Fort", "Afternoon", 4, false, true, "cultural", "high",
                           Arrays.asList("couple", "family"), 7, 10, jaipur),
            createAttraction("Hawa Mahal", "Evening", 2, false, true, "cultural", "high",
                           Arrays.asList("couple", "family"), 5, 9, jaipur)
        );

        // Goa attractions
        List<Attraction> goaAttractions = Arrays.asList(
            createAttraction("Beach relaxation", "Morning", 3, true, false, "foodie", "medium",
                           Arrays.asList("friends", "colleagues"), 8, 6, goa),
            createAttraction("Seafood lunch", "Afternoon", 2, false, true, "foodie", "medium",
                           Arrays.asList("friends", "colleagues"), 7, 8, goa),
            createAttraction("Beach party", "Evening", 3, false, false, "foodie", "medium",
                           Arrays.asList("friends", "colleagues"), 6, 7, goa)
        );

        // Kerala attractions
        List<Attraction> keralaAttractions = Arrays.asList(
            createAttraction("Houseboat cruise", "Morning", 4, true, false, "nature", "medium",
                           Arrays.asList("family", "solo"), 10, 7, kerala),
            createAttraction("Spice plantation tour", "Afternoon", 3, true, true, "nature", "medium",
                           Arrays.asList("family", "solo"), 9, 8, kerala),
            createAttraction("Cultural performance", "Evening", 2, false, true, "nature", "medium",
                           Arrays.asList("family", "solo"), 8, 9, kerala)
        );

        // Agra attractions
        List<Attraction> agraAttractions = Arrays.asList(
            createAttraction("Taj Mahal visit", "Morning", 4, false, true, "cultural", "medium",
                           Arrays.asList("couple", "family"), 5, 10, agra),
            createAttraction("Agra Fort", "Afternoon", 3, false, true, "cultural", "medium",
                           Arrays.asList("couple", "family"), 6, 10, agra),
            createAttraction("Sunset at Taj", "Evening", 2, false, true, "cultural", "medium",
                           Arrays.asList("couple", "family"), 5, 9, agra)
        );

        // Darjeeling attractions
        List<Attraction> darjeelingAttractions = Arrays.asList(
            createAttraction("Tea plantation tour", "Morning", 3, true, true, "relaxed", "low",
                           Arrays.asList("family", "solo"), 8, 7, darjeeling),
            createAttraction("Tiger Hill sunrise", "Early Morning", 2, true, false, "relaxed", "low",
                           Arrays.asList("family", "solo"), 9, 6, darjeeling),
            createAttraction("Tea tasting", "Afternoon", 1, false, true, "relaxed", "low",
                           Arrays.asList("family", "solo"), 7, 8, darjeeling)
        );

        // Varanasi attractions
        List<Attraction> varanasiAttractions = Arrays.asList(
            createAttraction("Ganges boat ride", "Morning", 2, true, true, "cultural", "low",
                           Arrays.asList("solo", "friends"), 7, 10, varanasi),
            createAttraction("Temple visit", "Afternoon", 3, false, true, "cultural", "low",
                           Arrays.asList("solo", "friends"), 6, 10, varanasi),
            createAttraction("Aarti ceremony", "Evening", 2, false, true, "cultural", "low",
                           Arrays.asList("solo", "friends"), 6, 9, varanasi)
        );

        // Save all attractions
        attractionRepository.saveAll(rishikeshAttractions);
        attractionRepository.saveAll(ootyAttractions);
        attractionRepository.saveAll(jaipurAttractions);
        attractionRepository.saveAll(goaAttractions);
        attractionRepository.saveAll(keralaAttractions);
        attractionRepository.saveAll(agraAttractions);
        attractionRepository.saveAll(darjeelingAttractions);
        attractionRepository.saveAll(varanasiAttractions);
    }

    private Attraction createAttraction(String name, String timeSlot, int duration, boolean eco,
                                      boolean cultural, String mood, String budget,
                                      List<String> travelTypes, int ecoScore, int culturalScore,
                                      Destination destination) {
        Attraction attraction = new Attraction();
        attraction.setName(name);
        attraction.setTimeSlot(timeSlot);
        attraction.setDuration(duration);
        attraction.setEco(eco);
        attraction.setCultural(cultural);
        attraction.setMood(mood);
        attraction.setBudget(budget);
        attraction.setTravelTypes(travelTypes);
        attraction.setEcoScore(ecoScore);
        attraction.setCulturalScore(culturalScore);
        attraction.setDestination(destination);
        return attraction;
    }
}